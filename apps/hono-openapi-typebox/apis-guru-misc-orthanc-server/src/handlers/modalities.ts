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

export const modalitiesHandler = new Hono()
  .get(
    '/modalities',
    describeRoute({
      deprecated: false,
      description:
        'List all the DICOM modalities that are known to Orthanc. This corresponds either to the content of the `DicomModalities` configuration option, or to the information stored in the database if `DicomModalitiesInDatabase` is `true`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description:
                  'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
              },
            },
          },
          description: '',
        },
      },
      summary: 'List DICOM modalities',
      tags: ['Networking'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/modalities/:id',
    describeRoute({
      deprecated: false,
      description: 'List the operations that are available for a DICOM modality.',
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
      summary: 'List operations on modality',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/modalities/:id',
    describeRoute({
      deprecated: false,
      description:
        'Define a new DICOM modality, or update an existing one. This change is permanent iff. `DicomModalitiesInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
      responses: { '200': { description: '' } },
      summary: 'Update DICOM modality',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            AET: Type.Optional(Type.String({ description: 'AET of the remote DICOM modality' })),
            AllowEcho: Type.Optional(
              Type.Boolean({
                description: 'Whether to accept C-ECHO SCU commands issued by the remote modality',
              }),
            ),
            AllowFind: Type.Optional(
              Type.Boolean({
                description: 'Whether to accept C-FIND SCU commands issued by the remote modality',
              }),
            ),
            AllowFindWorklist: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
              }),
            ),
            AllowGet: Type.Optional(
              Type.Boolean({
                description: 'Whether to accept C-GET SCU commands issued by the remote modality',
              }),
            ),
            AllowMove: Type.Optional(
              Type.Boolean({
                description: 'Whether to accept C-MOVE SCU commands issued by the remote modality',
              }),
            ),
            AllowStorageCommitment: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to accept storage commitment requests issued by the remote modality',
              }),
            ),
            AllowStore: Type.Optional(
              Type.Boolean({
                description: 'Whether to accept C-STORE SCU commands issued by the remote modality',
              }),
            ),
            AllowTranscoding: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
              }),
            ),
            Host: Type.Optional(
              Type.String({
                description: 'Host address of the remote DICOM modality (typically, an IP address)',
              }),
            ),
            Manufacturer: Type.Optional(
              Type.String({
                description:
                  'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
              }),
            ),
            Port: Type.Optional(
              Type.Number({ description: 'TCP port of the remote DICOM modality' }),
            ),
            UseDicomTls: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
              }),
            ),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/modalities/:id',
    describeRoute({
      deprecated: false,
      description:
        'Delete one DICOM modality. This change is permanent iff. `DicomModalitiesInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
      responses: { '200': { description: '' } },
      summary: 'Delete DICOM modality',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/modalities/:id/configuration',
    describeRoute({
      deprecated: false,
      description: 'Get detailed information about the configuration of some DICOM modality',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Configuration of the modality',
                example: {
                  AET: 'ORTHANCTEST',
                  AllowEcho: true,
                  AllowEventReport: true,
                  AllowFind: true,
                  AllowFindWorklist: true,
                  AllowGet: true,
                  AllowMove: true,
                  AllowNAction: true,
                  AllowStore: true,
                  AllowTranscoding: true,
                  Host: '127.0.1.1',
                  Manufacturer: 'Generic',
                  Port: 5001,
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get modality configuration',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/echo',
    describeRoute({
      deprecated: false,
      description:
        'Trigger C-ECHO SCU command against the DICOM modality whose identifier is provided in URL: https://book.orthanc-server.com/users/rest.html#performing-c-echo',
      responses: { '200': { description: '' } },
      summary: 'Trigger C-ECHO SCU',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            CheckFind: Type.Optional(
              Type.Boolean({
                description:
                  'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
              }),
            ),
            Timeout: Type.Optional(
              Type.Number({ description: 'Timeout for the C-ECHO command, in seconds' }),
            ),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find',
    describeRoute({
      deprecated: true,
      description:
        'Trigger a sequence of C-FIND SCU commands against the DICOM modality whose identifier is provided in URL, in order to discover a hierarchy of matching patients/studies/series. Deprecated in favor of `/modalities/{id}/query`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description:
                  'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
              },
            },
          },
          description: '',
        },
      },
      summary: 'Hierarchical C-FIND SCU',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Any({
          description: 'Associative array containing the query on the values of the DICOM tags',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-instance',
    describeRoute({
      deprecated: true,
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find an instance. Deprecated in favor of `/modalities/{id}/query`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description: 'JSON array describing the DICOM tags of the matching instances',
              },
            },
          },
          description: '',
        },
      },
      summary: 'C-FIND SCU for instances',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Any({
          description: 'Associative array containing the query on the values of the DICOM tags',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-patient',
    describeRoute({
      deprecated: true,
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a patient. Deprecated in favor of `/modalities/{id}/query`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description: 'JSON array describing the DICOM tags of the matching patients',
              },
            },
          },
          description: '',
        },
      },
      summary: 'C-FIND SCU for patients',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Any({
          description: 'Associative array containing the query on the values of the DICOM tags',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-series',
    describeRoute({
      deprecated: true,
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a series. Deprecated in favor of `/modalities/{id}/query`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description: 'JSON array describing the DICOM tags of the matching series',
              },
            },
          },
          description: '',
        },
      },
      summary: 'C-FIND SCU for series',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Any({
          description: 'Associative array containing the query on the values of the DICOM tags',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-study',
    describeRoute({
      deprecated: true,
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a study. Deprecated in favor of `/modalities/{id}/query`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description: 'JSON array describing the DICOM tags of the matching studies',
              },
            },
          },
          description: '',
        },
      },
      summary: 'C-FIND SCU for studies',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Any({
          description: 'Associative array containing the query on the values of the DICOM tags',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/find-worklist',
    describeRoute({
      deprecated: false,
      description:
        'Trigger C-FIND SCU command against the remote worklists of the DICOM modality whose identifier is provided in URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description: 'JSON array describing the DICOM tags of the matching worklists',
              },
            },
          },
          description: '',
        },
      },
      summary: 'C-FIND SCU for worklist',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            Full: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
              }),
            ),
            Query: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Associative array containing the filter on the values of the DICOM tags',
                },
              ),
            ),
            Short: Type.Optional(
              Type.Boolean({
                description: 'If set to `true`, report the DICOM tags in hexadecimal format',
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
    '/modalities/:id/move',
    describeRoute({
      deprecated: false,
      description:
        'Start a C-MOVE SCU command as a job, in order to drive the execution of a sequence of C-STORE commands by some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-c-move',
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
      summary: 'Trigger C-MOVE SCU',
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
            Level: Type.Optional(
              Type.String({
                description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
              }),
            ),
            LocalAet: Type.Optional(
              Type.String({
                description:
                  'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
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
              Type.Array(Type.Object({}), {
                description: 'List of queries identifying all the DICOM resources to be sent',
              }),
            ),
            Synchronous: Type.Optional(
              Type.Boolean({
                description:
                  'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              }),
            ),
            TargetAet: Type.Optional(
              Type.String({
                description:
                  'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
              }),
            ),
            Timeout: Type.Optional(
              Type.Number({ description: 'Timeout for the C-MOVE command, in seconds' }),
            ),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/query',
    describeRoute({
      deprecated: false,
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL: https://book.orthanc-server.com/users/rest.html#performing-query-retrieve-c-find-and-find-with-rest',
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
                        Type.Object(
                          {},
                          {
                            description: 'Identifier of the query, to be used with `/queries/{id}`',
                          },
                        ),
                      ),
                      Path: Type.Optional(
                        Type.Object({}, { description: 'Root path to the query in the REST API' }),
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
      summary: 'Trigger C-FIND SCU',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            Level: Type.Optional(
              Type.String({
                description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
              }),
            ),
            LocalAet: Type.Optional(
              Type.String({
                description:
                  'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
              }),
            ),
            Normalize: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
              }),
            ),
            Query: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Associative array containing the filter on the values of the DICOM tags',
                },
              ),
            ),
            Timeout: Type.Optional(
              Type.Number({
                description:
                  'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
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
    '/modalities/:id/storage-commitment',
    describeRoute({
      deprecated: false,
      description:
        'Trigger a storage commitment request to some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/storage-commitment.html#storage-commitment-scu',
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
                        Type.Object(
                          {},
                          {
                            description:
                              'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
                          },
                        ),
                      ),
                      Path: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'Root path to the storage commitment report in the REST API',
                          },
                        ),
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
      summary: 'Trigger storage commitment request',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            DicomInstances: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
              }),
            ),
            Resources: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
              }),
            ),
            Timeout: Type.Optional(
              Type.Number({
                description: 'Timeout for the storage commitment command (new in Orthanc 1.9.1)',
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
    '/modalities/:id/store',
    describeRoute({
      deprecated: false,
      description:
        'Start a C-STORE SCU command as a job, in order to send DICOM resources stored locally to some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#rest-store-scu',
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
      summary: 'Trigger C-STORE SCU',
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
            CalledAet: Type.Optional(
              Type.String({
                description:
                  'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
              }),
            ),
            Host: Type.Optional(
              Type.String({
                description:
                  'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
              }),
            ),
            LocalAet: Type.Optional(
              Type.String({
                description:
                  'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
              }),
            ),
            MoveOriginatorAet: Type.Optional(
              Type.String({
                description:
                  'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
              }),
            ),
            MoveOriginatorID: Type.Optional(
              Type.Number({
                description:
                  'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
              }),
            ),
            Permissive: Type.Optional(
              Type.Boolean({
                description: 'If `true`, ignore errors during the individual steps of the job.',
              }),
            ),
            Port: Type.Optional(
              Type.Number({
                description:
                  'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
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
            StorageCommitment: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
              }),
            ),
            Synchronous: Type.Optional(
              Type.Boolean({
                description:
                  'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              }),
            ),
            Timeout: Type.Optional(
              Type.Number({ description: 'Timeout for the C-STORE command, in seconds' }),
            ),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/modalities/:id/store-straight',
    describeRoute({
      deprecated: false,
      description:
        'Synchronously send the DICOM instance in the POST body to the remote DICOM modality whose identifier is provided in URL, without having to first store it locally within Orthanc. This is an alternative to command-line tools such as `storescu` from DCMTK or dcm4che.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      SOPClassUID: Type.Optional(
                        Type.String({
                          description:
                            'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
                        }),
                      ),
                      SOPInstanceUID: Type.Optional(
                        Type.String({
                          description:
                            'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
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
      summary: 'Straight C-STORE SCU',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
