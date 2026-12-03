import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z
        .object({
          CertificateFile: z
            .string()
            .meta({ description: 'SSL certificate for the HTTPS connections' })
            .exactOptional(),
          CertificateKeyFile: z
            .string()
            .meta({ description: 'Key file for the SSL certificate for the HTTPS connections' })
            .exactOptional(),
          CertificateKeyPassword: z
            .string()
            .meta({ description: 'Key password for the SSL certificate for the HTTPS connections' })
            .exactOptional(),
          HttpHeaders: z
            .object({})
            .meta({ description: 'HTTP headers to be used for the connections to the remote peer' })
            .exactOptional(),
          Password: z
            .string()
            .meta({ description: 'Password for the credentials' })
            .exactOptional(),
          URL: z
            .string()
            .meta({
              description:
                'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
            })
            .exactOptional(),
          Username: z
            .string()
            .meta({ description: 'Username for the credentials' })
            .exactOptional(),
        })
        .meta({ description: '' }),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
                z
                  .object({
                    ID: z
                      .string()
                      .meta({ description: 'In asynchronous mode, identifier of the job' })
                      .exactOptional(),
                    Path: z
                      .string()
                      .meta({
                        description: 'In asynchronous mode, path to access the job in the REST API',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Send to Orthanc peer',
      tags: ['Networking'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z
        .object({
          Asynchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            })
            .exactOptional(),
          Compress: z
            .boolean()
            .meta({
              description:
                'Whether to compress the DICOM instances using gzip before the actual sending',
            })
            .exactOptional(),
          Permissive: z
            .boolean()
            .meta({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            })
            .exactOptional(),
          Priority: z
            .number()
            .meta({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            })
            .exactOptional(),
          Resources: z
            .array(z.string())
            .meta({
              description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
            })
            .exactOptional(),
          Synchronous: z
            .boolean()
            .meta({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            })
            .exactOptional(),
          Transcode: z
            .string()
            .meta({
              description:
                'Transcode to the provided DICOM transfer syntax before the actual sending',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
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
                z
                  .object({
                    ID: z
                      .string()
                      .meta({
                        description:
                          'Orthanc identifier of the DICOM instance in the remote Orthanc peer',
                      })
                      .exactOptional(),
                    ParentPatient: z
                      .string()
                      .meta({
                        description:
                          'Orthanc identifier of the parent patient in the remote Orthanc peer',
                      })
                      .exactOptional(),
                    ParentSeries: z
                      .string()
                      .meta({
                        description:
                          'Orthanc identifier of the parent series in the remote Orthanc peer',
                      })
                      .exactOptional(),
                    ParentStudy: z
                      .string()
                      .meta({
                        description:
                          'Orthanc identifier of the parent study in the remote Orthanc peer',
                      })
                      .exactOptional(),
                    Path: z
                      .string()
                      .meta({
                        description: 'Path to the DICOM instance in the remote Orthanc server',
                      })
                      .exactOptional(),
                    Status: z
                      .string()
                      .meta({ description: 'Status of the store operation' })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Straight store to peer',
      tags: ['Networking'],
    }),
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
