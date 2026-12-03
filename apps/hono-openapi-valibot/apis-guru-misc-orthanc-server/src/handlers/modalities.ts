import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            AET: v.pipe(v.string(), v.description('AET of the remote DICOM modality')),
            AllowEcho: v.pipe(
              v.boolean(),
              v.description('Whether to accept C-ECHO SCU commands issued by the remote modality'),
            ),
            AllowFind: v.pipe(
              v.boolean(),
              v.description('Whether to accept C-FIND SCU commands issued by the remote modality'),
            ),
            AllowFindWorklist: v.pipe(
              v.boolean(),
              v.description(
                'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
              ),
            ),
            AllowGet: v.pipe(
              v.boolean(),
              v.description('Whether to accept C-GET SCU commands issued by the remote modality'),
            ),
            AllowMove: v.pipe(
              v.boolean(),
              v.description('Whether to accept C-MOVE SCU commands issued by the remote modality'),
            ),
            AllowStorageCommitment: v.pipe(
              v.boolean(),
              v.description(
                'Whether to accept storage commitment requests issued by the remote modality',
              ),
            ),
            AllowStore: v.pipe(
              v.boolean(),
              v.description('Whether to accept C-STORE SCU commands issued by the remote modality'),
            ),
            AllowTranscoding: v.pipe(
              v.boolean(),
              v.description(
                'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
              ),
            ),
            Host: v.pipe(
              v.string(),
              v.description('Host address of the remote DICOM modality (typically, an IP address)'),
            ),
            Manufacturer: v.pipe(
              v.string(),
              v.description(
                'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
              ),
            ),
            Port: v.pipe(v.number(), v.description('TCP port of the remote DICOM modality')),
            UseDicomTls: v.pipe(
              v.boolean(),
              v.description(
                'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
              ),
            ),
          }),
        ),
        v.description(''),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            CheckFind: v.pipe(
              v.boolean(),
              v.description(
                'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-ECHO command, in seconds'),
            ),
          }),
        ),
        v.description(''),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.any(),
        v.description('Associative array containing the query on the values of the DICOM tags'),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.any(),
        v.description('Associative array containing the query on the values of the DICOM tags'),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.any(),
        v.description('Associative array containing the query on the values of the DICOM tags'),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.any(),
        v.description('Associative array containing the query on the values of the DICOM tags'),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.any(),
        v.description('Associative array containing the query on the values of the DICOM tags'),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Full: v.pipe(
              v.boolean(),
              v.description(
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
              ),
            ),
            Query: v.pipe(
              v.object({}),
              v.description(
                'Associative array containing the filter on the values of the DICOM tags',
              ),
            ),
            Short: v.pipe(
              v.boolean(),
              v.description('If set to `true`, report the DICOM tags in hexadecimal format'),
            ),
          }),
        ),
        v.description(''),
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
                v.pipe(
                  v.partial(
                    v.object({
                      ID: v.pipe(
                        v.string(),
                        v.description('In asynchronous mode, identifier of the job'),
                      ),
                      Path: v.pipe(
                        v.string(),
                        v.description(
                          'In asynchronous mode, path to access the job in the REST API',
                        ),
                      ),
                    }),
                  ),
                  v.description(''),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Asynchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
              ),
            ),
            Level: v.pipe(
              v.string(),
              v.description('Level of the query (`Patient`, `Study`, `Series` or `Instance`)'),
            ),
            LocalAet: v.pipe(
              v.string(),
              v.description(
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
              ),
            ),
            Permissive: v.pipe(
              v.boolean(),
              v.description('If `true`, ignore errors during the individual steps of the job.'),
            ),
            Priority: v.pipe(
              v.number(),
              v.description(
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
              ),
            ),
            Resources: v.pipe(
              v.array(v.object({})),
              v.description('List of queries identifying all the DICOM resources to be sent'),
            ),
            Synchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              ),
            ),
            TargetAet: v.pipe(
              v.string(),
              v.description(
                'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-MOVE command, in seconds'),
            ),
          }),
        ),
        v.description(''),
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
                v.pipe(
                  v.partial(
                    v.object({
                      ID: v.pipe(
                        v.object({}),
                        v.description('Identifier of the query, to be used with `/queries/{id}`'),
                      ),
                      Path: v.pipe(
                        v.object({}),
                        v.description('Root path to the query in the REST API'),
                      ),
                    }),
                  ),
                  v.description(''),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Level: v.pipe(
              v.string(),
              v.description('Level of the query (`Patient`, `Study`, `Series` or `Instance`)'),
            ),
            LocalAet: v.pipe(
              v.string(),
              v.description(
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
              ),
            ),
            Normalize: v.pipe(
              v.boolean(),
              v.description(
                'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
              ),
            ),
            Query: v.pipe(
              v.object({}),
              v.description(
                'Associative array containing the filter on the values of the DICOM tags',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description(
                'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
              ),
            ),
          }),
        ),
        v.description(''),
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
                v.pipe(
                  v.partial(
                    v.object({
                      ID: v.pipe(
                        v.object({}),
                        v.description(
                          'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
                        ),
                      ),
                      Path: v.pipe(
                        v.object({}),
                        v.description('Root path to the storage commitment report in the REST API'),
                      ),
                    }),
                  ),
                  v.description(''),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            DicomInstances: v.pipe(
              v.array(v.object({})),
              v.description(
                'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
              ),
            ),
            Resources: v.pipe(
              v.array(v.string()),
              v.description(
                'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the storage commitment command (new in Orthanc 1.9.1)'),
            ),
          }),
        ),
        v.description(''),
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
                v.pipe(
                  v.partial(
                    v.object({
                      ID: v.pipe(
                        v.string(),
                        v.description('In asynchronous mode, identifier of the job'),
                      ),
                      Path: v.pipe(
                        v.string(),
                        v.description(
                          'In asynchronous mode, path to access the job in the REST API',
                        ),
                      ),
                    }),
                  ),
                  v.description(''),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            Asynchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
              ),
            ),
            CalledAet: v.pipe(
              v.string(),
              v.description(
                'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
              ),
            ),
            Host: v.pipe(
              v.string(),
              v.description(
                'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
              ),
            ),
            LocalAet: v.pipe(
              v.string(),
              v.description(
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
              ),
            ),
            MoveOriginatorAet: v.pipe(
              v.string(),
              v.description(
                'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
              ),
            ),
            MoveOriginatorID: v.pipe(
              v.number(),
              v.description(
                'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
              ),
            ),
            Permissive: v.pipe(
              v.boolean(),
              v.description('If `true`, ignore errors during the individual steps of the job.'),
            ),
            Port: v.pipe(
              v.number(),
              v.description(
                'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
              ),
            ),
            Priority: v.pipe(
              v.number(),
              v.description(
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
              ),
            ),
            Resources: v.pipe(
              v.array(v.string()),
              v.description(
                'List of the Orthanc identifiers of all the DICOM resources to be sent',
              ),
            ),
            StorageCommitment: v.pipe(
              v.boolean(),
              v.description(
                'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
              ),
            ),
            Synchronous: v.pipe(
              v.boolean(),
              v.description(
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
              ),
            ),
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-STORE command, in seconds'),
            ),
          }),
        ),
        v.description(''),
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
                v.pipe(
                  v.partial(
                    v.object({
                      SOPClassUID: v.pipe(
                        v.string(),
                        v.description(
                          'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
                        ),
                      ),
                      SOPInstanceUID: v.pipe(
                        v.string(),
                        v.description(
                          'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
                        ),
                      ),
                    }),
                  ),
                  v.description(''),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
