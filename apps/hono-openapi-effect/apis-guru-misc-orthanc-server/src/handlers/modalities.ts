import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AET: Schema.optionalKey(
            Schema.String.annotate({ description: 'AET of the remote DICOM modality' }),
          ),
          AllowEcho: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to accept C-ECHO SCU commands issued by the remote modality',
            }),
          ),
          AllowFind: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to accept C-FIND SCU commands issued by the remote modality',
            }),
          ),
          AllowFindWorklist: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
            }),
          ),
          AllowGet: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to accept C-GET SCU commands issued by the remote modality',
            }),
          ),
          AllowMove: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to accept C-MOVE SCU commands issued by the remote modality',
            }),
          ),
          AllowStorageCommitment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to accept storage commitment requests issued by the remote modality',
            }),
          ),
          AllowStore: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to accept C-STORE SCU commands issued by the remote modality',
            }),
          ),
          AllowTranscoding: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
            }),
          ),
          Host: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Host address of the remote DICOM modality (typically, an IP address)',
            }),
          ),
          Manufacturer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
            }),
          ),
          Port: Schema.optionalKey(
            Schema.Number.annotate({ description: 'TCP port of the remote DICOM modality' }),
          ),
          UseDicomTls: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
            }),
          ),
        }).annotate({ description: '' }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CheckFind: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Timeout for the C-ECHO command, in seconds' }),
          ),
        }).annotate({ description: '' }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Full: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            }),
          ),
          Query: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array containing the filter on the values of the DICOM tags',
            }),
          ),
          Short: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to `true`, report the DICOM tags in hexadecimal format',
            }),
          ),
        }).annotate({ description: '' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ID: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'In asynchronous mode, identifier of the job',
                      }),
                    ),
                    Path: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'In asynchronous mode, path to access the job in the REST API',
                      }),
                    ),
                  }).annotate({ description: '' }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          Level: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            }),
          ),
          LocalAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            }),
          ),
          Permissive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Priority: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description: 'List of queries identifying all the DICOM resources to be sent',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          TargetAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Timeout for the C-MOVE command, in seconds' }),
          ),
        }).annotate({ description: '' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ID: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description: 'Identifier of the query, to be used with `/queries/{id}`',
                      }),
                    ),
                    Path: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description: 'Root path to the query in the REST API',
                      }),
                    ),
                  }).annotate({ description: '' }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Level: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            }),
          ),
          LocalAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            }),
          ),
          Normalize: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
            }),
          ),
          Query: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array containing the filter on the values of the DICOM tags',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
            }),
          ),
        }).annotate({ description: '' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ID: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
                      }),
                    ),
                    Path: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description: 'Root path to the storage commitment report in the REST API',
                      }),
                    ),
                  }).annotate({ description: '' }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DicomInstances: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Timeout for the storage commitment command (new in Orthanc 1.9.1)',
            }),
          ),
        }).annotate({ description: '' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ID: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'In asynchronous mode, identifier of the job',
                      }),
                    ),
                    Path: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'In asynchronous mode, path to access the job in the REST API',
                      }),
                    ),
                  }).annotate({ description: '' }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
          CalledAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
            }),
          ),
          Host: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
            }),
          ),
          LocalAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
            }),
          ),
          MoveOriginatorAet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
            }),
          ),
          MoveOriginatorID: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
            }),
          ),
          Permissive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Port: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
            }),
          ),
          Priority: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
            }),
          ),
          StorageCommitment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Timeout for the C-STORE command, in seconds' }),
          ),
        }).annotate({ description: '' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    SOPClassUID: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
                      }),
                    ),
                    SOPInstanceUID: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
                      }),
                    ),
                  }).annotate({ description: '' }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
