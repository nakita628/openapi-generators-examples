import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const peersHandler = new Hono()
  .get(
    '/peers',
    describeRoute({
      deprecated: false,
      description:
        'List all the Orthanc peers that are known to Orthanc. This corresponds either to the content of the `OrthancPeers` configuration option, or to the information stored in the database if `OrthancPeersInDatabase` is `true`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description:
                  'JSON array containing either the identifiers of the peers, or detailed information about the peers (if `expand` argument is provided)',
              },
            },
          },
          description: '',
        },
      },
      summary: 'List Orthanc peers',
      tags: ['Networking'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/peers/:id',
    describeRoute({
      deprecated: false,
      description: 'List the operations that are available for an Orthanc peer.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'List of the available operations' },
            },
          },
          description: '',
        },
      },
      summary: 'List operations on peer',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/peers/:id',
    describeRoute({
      deprecated: false,
      description:
        'Define a new Orthanc peer, or update an existing one. This change is permanent iff. `OrthancPeersInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
      responses: { '200': { description: '' } },
      summary: 'Update Orthanc peer',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            CertificateFile: Type.Optional(
              Type.String({ description: 'SSL certificate for the HTTPS connections' }),
            ),
            CertificateKeyFile: Type.Optional(
              Type.String({
                description: 'Key file for the SSL certificate for the HTTPS connections',
              }),
            ),
            CertificateKeyPassword: Type.Optional(
              Type.String({
                description: 'Key password for the SSL certificate for the HTTPS connections',
              }),
            ),
            HttpHeaders: Type.Optional(
              Type.Object(
                {},
                { description: 'HTTP headers to be used for the connections to the remote peer' },
              ),
            ),
            Password: Type.Optional(Type.String({ description: 'Password for the credentials' })),
            URL: Type.Optional(
              Type.String({
                description:
                  'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
              }),
            ),
            Username: Type.Optional(Type.String({ description: 'Username for the credentials' })),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/peers/:id',
    describeRoute({
      deprecated: false,
      description:
        'Delete one Orthanc peer. This change is permanent iff. `OrthancPeersInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
      responses: { '200': { description: '' } },
      summary: 'Delete Orthanc peer',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/peers/:id/configuration',
    describeRoute({
      deprecated: false,
      description: 'Get detailed information about the configuration of some Orthanc peer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Configuration of the peer',
                example: {
                  HttpHeaders: {},
                  Password: null,
                  Pkcs11: false,
                  Url: 'http://127.0.1.1:5000/',
                  Username: 'alice',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get peer configuration',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/peers/:id/store',
    describeRoute({
      deprecated: false,
      description:
        'Send DICOM resources stored locally to some remote Orthanc peer whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#sending-one-resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      ID: Type.Optional(
                        Type.String({ description: 'In asynchronous mode, identifier of the job' }),
                      ),
                      Path: Type.Optional(
                        Type.String({
                          description:
                            'In asynchronous mode, path to access the job in the REST API',
                        }),
                      ),
                    },
                    { description: '' },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Send to Orthanc peer',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            Asynchronous: Type.Optional(
              Type.Boolean({
                description:
                  'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
              }),
            ),
            Compress: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to compress the DICOM instances using gzip before the actual sending',
              }),
            ),
            Permissive: Type.Optional(
              Type.Boolean({
                description: 'If `true`, ignore errors during the individual steps of the job.',
              }),
            ),
            Priority: Type.Optional(
              Type.Number({
                description:
                  'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
              }),
            ),
            Resources: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'List of the Orthanc identifiers of all the DICOM resources to be sent',
              }),
            ),
            Synchronous: Type.Optional(
              Type.Boolean({
                description:
                  'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              }),
            ),
            Transcode: Type.Optional(
              Type.String({
                description:
                  'Transcode to the provided DICOM transfer syntax before the actual sending',
              }),
            ),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/peers/:id/store-straight',
    describeRoute({
      deprecated: false,
      description:
        'Synchronously send the DICOM instance in the POST body to the Orthanc peer whose identifier is provided in URL, without having to first store it locally within Orthanc. This is an alternative to command-line tools such as `curl`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      ID: Type.Optional(
                        Type.String({
                          description:
                            'Orthanc identifier of the DICOM instance in the remote Orthanc peer',
                        }),
                      ),
                      ParentPatient: Type.Optional(
                        Type.String({
                          description:
                            'Orthanc identifier of the parent patient in the remote Orthanc peer',
                        }),
                      ),
                      ParentSeries: Type.Optional(
                        Type.String({
                          description:
                            'Orthanc identifier of the parent series in the remote Orthanc peer',
                        }),
                      ),
                      ParentStudy: Type.Optional(
                        Type.String({
                          description:
                            'Orthanc identifier of the parent study in the remote Orthanc peer',
                        }),
                      ),
                      Path: Type.Optional(
                        Type.String({
                          description: 'Path to the DICOM instance in the remote Orthanc server',
                        }),
                      ),
                      Status: Type.Optional(
                        Type.String({ description: 'Status of the store operation' }),
                      ),
                    },
                    { description: '' },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Straight store to peer',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/peers/:id/system',
    describeRoute({
      deprecated: false,
      description:
        'Get system information about some Orthanc peer. This corresponds to doing a `GET` request against the `/system` URI of the remote peer. This route can be used to test connectivity.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'System information about the peer' },
            },
          },
          description: '',
        },
      },
      summary: 'Get peer system information',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
