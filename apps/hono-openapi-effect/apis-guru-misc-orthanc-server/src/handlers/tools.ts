import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const toolsHandler = new Hono()
  .get(
    '/tools',
    describeRoute({
      deprecated: false,
      description: 'List the available operations under URI `/tools/`',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'List of the available operations',
                example: [
                  'accepted-transfer-syntaxes',
                  'bulk-anonymize',
                  'bulk-content',
                  'bulk-delete',
                  'bulk-modify',
                  'create-archive',
                  'create-dicom',
                  'create-media',
                  'create-media-extended',
                  'default-encoding',
                  'dicom-conformance',
                  'dicom-echo',
                  'execute-script',
                  'find',
                  'generate-uid',
                  'invalidate-tags',
                  'log-level',
                  'log-level-dicom',
                  'log-level-generic',
                  'log-level-http',
                  'log-level-jobs',
                  'log-level-lua',
                  'log-level-plugins',
                  'log-level-sqlite',
                  'lookup',
                  'metrics',
                  'metrics-prometheus',
                  'now',
                  'now-local',
                  'reconstruct',
                  'reset',
                  'shutdown',
                  'unknown-sop-class-accepted',
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List operations',
      tags: ['Other'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/accepted-transfer-syntaxes',
    describeRoute({
      deprecated: false,
      description:
        'Get the list of UIDs of the DICOM transfer syntaxes that are accepted by Orthanc C-STORE SCP. This corresponds to the configuration options `AcceptedTransferSyntaxes` and `XXXTransferSyntaxAccepted`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'JSON array containing the transfer syntax UIDs' },
            },
          },
          description: '',
        },
      },
      summary: 'Get accepted transfer syntaxes',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/accepted-transfer-syntaxes',
    describeRoute({
      deprecated: false,
      description: 'Set the DICOM transfer syntaxes that accepted by Orthanc C-STORE SCP',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description: 'JSON array containing the now-accepted transfer syntax UIDs',
              },
            },
          },
          description: '',
        },
      },
      summary: 'Set accepted transfer syntaxes',
      tags: ['System'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'JSON array containing a list of transfer syntax UIDs to be accepted. Wildcards `?` and `*` are accepted.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/bulk-anonymize',
    describeRoute({
      deprecated: false,
      description:
        'Start a job that will anonymize all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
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
                  }).annotate({
                    description:
                      'The list of all the resources that have been created by this anonymization',
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Anonymize a set of resources',
      tags: ['System'],
    }),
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
          DicomVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
            }),
          ),
          Force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
            }),
          ),
          Keep: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            }),
          ),
          KeepPrivateTags: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Keep the private tags from the DICOM instances (defaults to `false`)',
            }),
          ),
          KeepSource: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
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
          PrivateCreator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private creator to be used for private tags in `Replace`',
            }),
          ),
          Remove: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            }),
          ),
          Replace: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/bulk-content',
    describeRoute({
      deprecated: false,
      description:
        'Get the content all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field, in one single call.',
      responses: { '200': { description: '' } },
      summary: 'Describe a set of resources',
      tags: ['System'],
    }),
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
          Level: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This optional argument specifies the level of interest (can be `Patient`, `Study`, `Series` or `Instance`). Orthanc will loop over the items inside `Resources`, and explore upward or downward in the DICOM hierarchy in order to find the level of interest.',
            }),
          ),
          Metadata: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true` (default value), the metadata associated with the resources will also be retrieved.',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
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
    '/tools/bulk-delete',
    describeRoute({
      deprecated: false,
      description:
        'Delete all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
      responses: { '200': { description: '' } },
      summary: 'Delete a set of resources',
      tags: ['System'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/bulk-modify',
    describeRoute({
      deprecated: false,
      description:
        'Start a job that will modify all the DICOM patients, studies, series or instances whose identifiers are provided in the `Resources` field.',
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
                  }).annotate({
                    description:
                      'The list of all the resources that have been altered by this modification',
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Modify a set of resources',
      tags: ['System'],
    }),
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
          Force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
            }),
          ),
          Keep: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
            }),
          ),
          KeepSource: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
            }),
          ),
          Level: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Level of the modification (`Patient`, `Study`, `Series` or `Instance`). If absent, the level defaults to `Instance`, but is set to `Patient` if `PatientID` is modified, to `Study` if `StudyInstanceUID` is modified, or to `Series` if `SeriesInstancesUID` is modified. (new in Orthanc 1.9.7)',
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
          PrivateCreator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private creator to be used for private tags in `Replace`',
            }),
          ),
          Remove: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            }),
          ),
          RemovePrivateTags: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Remove the private tags from the DICOM instances (defaults to `false`)',
            }),
          ),
          Replace: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            }),
          ),
          Resources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/create-archive',
    describeRoute({
      deprecated: false,
      description:
        'Create a ZIP archive containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ID: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Identifier of the job' }),
                    ),
                    Path: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Path to access the job in the REST API',
                      }),
                    ),
                  }).annotate({
                    description:
                      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
                  }),
                ),
              ),
            },
            'application/zip': {
              examples: {},
              schema: { description: 'In synchronous mode, the ZIP file containing the archive' },
            },
          },
          description: '',
        },
      },
      summary: 'Create ZIP archive',
      tags: ['System'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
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
              description: 'The list of Orthanc identifiers of interest.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/create-dicom',
    describeRoute({
      deprecated: false,
      description: 'Create one DICOM instance, and store it into Orthanc',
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
                        description: 'Orthanc identifier of the newly created instance',
                      }),
                    ),
                    Path: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Path to access the instance in the REST API',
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
      summary: 'Create one DICOM instance',
      tags: ['System'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field can be used to embed an image (pixel data) or a PDF inside the created DICOM instance. The PNG image, the JPEG image or the PDF file must be provided using their [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme). This field can possibly contain a JSON array, in which case a DICOM series is created containing one DICOM instance for each item in the `Content` field.',
            }),
          ),
          Force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Avoid the consistency checks for the DICOM tags that enforce the DICOM model of the real-world. You can notably use this flag if you need to manually set the tags `StudyInstanceUID`, `SeriesInstanceUID`, or `SOPInstanceUID`. Be careful with this feature.',
            }),
          ),
          InterpretBinaryTags: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If some value in the `Tags` associative array is formatted according to some [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme), whether this value is decoded to a binary value or kept as such (`true` by default)',
            }),
          ),
          Parent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If present, the newly created instance will be attached to the parent DICOM resource whose Orthanc identifier is contained in this field. The DICOM tags of the parent modules in the DICOM hierarchy will be automatically copied to the newly created instance.',
            }),
          ),
          PrivateCreator: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The private creator to be used for private tags in `Tags`',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array containing the tags of the new instance to be created',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/create-media',
    describeRoute({
      deprecated: false,
      description:
        'Create a DICOMDIR media containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ID: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Identifier of the job' }),
                    ),
                    Path: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Path to access the job in the REST API',
                      }),
                    ),
                  }).annotate({
                    description:
                      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
                  }),
                ),
              ),
            },
            'application/zip': {
              examples: {},
              schema: { description: 'In synchronous mode, the ZIP file containing the archive' },
            },
          },
          description: '',
        },
      },
      summary: 'Create DICOMDIR media',
      tags: ['System'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
            }),
          ),
          Extended: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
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
              description: 'The list of Orthanc identifiers of interest.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/create-media-extended',
    describeRoute({
      deprecated: false,
      description:
        'Create a DICOMDIR media containing the DICOM resources (patients, studies, series, or instances) whose Orthanc identifiers are provided in the body',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ID: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Identifier of the job' }),
                    ),
                    Path: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Path to access the job in the REST API',
                      }),
                    ),
                  }).annotate({
                    description:
                      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
                  }),
                ),
              ),
            },
            'application/zip': {
              examples: {},
              schema: { description: 'In synchronous mode, the ZIP file containing the archive' },
            },
          },
          description: '',
        },
      },
      summary: 'Create DICOMDIR media',
      tags: ['System'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Asynchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
            }),
          ),
          Extended: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `true`.',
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
              description: 'The list of Orthanc identifiers of interest.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            }),
          ),
          Transcode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/default-encoding',
    describeRoute({
      deprecated: false,
      description:
        'Get the default encoding that is used by Orthanc if parsing a DICOM instance without the `SpecificCharacterEncoding` tag, or during C-FIND. This corresponds to the configuration option `DefaultEncoding`.',
      responses: {
        '200': {
          content: {
            'text/plain': { examples: {}, schema: { description: 'The name of the encoding' } },
          },
          description: '',
        },
      },
      summary: 'Get default encoding',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/default-encoding',
    describeRoute({
      deprecated: false,
      description:
        'Change the default encoding that is used by Orthanc if parsing a DICOM instance without the `SpecificCharacterEncoding` tag, or during C-FIND. This corresponds to the configuration option `DefaultEncoding`.',
      responses: { '200': { description: '' } },
      summary: 'Set default encoding',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/dicom-conformance',
    describeRoute({
      deprecated: false,
      description: 'Get the DICOM conformance statement of Orthanc',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'The DICOM conformance statement' },
            },
          },
          description: '',
        },
      },
      summary: 'Get DICOM conformance',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/dicom-echo',
    describeRoute({
      deprecated: false,
      description:
        'Trigger C-ECHO SCU command against a DICOM modality described in the POST body, without having to register the modality in some `/modalities/{id}` (new in Orthanc 1.8.1)',
      responses: { '200': { description: '' } },
      summary: 'Trigger C-ECHO SCU',
      tags: ['System'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AET: Schema.optionalKey(
            Schema.String.annotate({ description: 'AET of the remote DICOM modality' }),
          ),
          CheckFind: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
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
          Timeout: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Timeout for the C-ECHO command, in seconds' }),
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
  .post(
    '/tools/execute-script',
    describeRoute({
      deprecated: false,
      description:
        'Execute the provided Lua script by the Orthanc server. This is very insecure for Orthanc servers that are remotely accessible, cf. configuration option `ExecuteLuaEnabled`',
      responses: {
        '200': {
          content: {
            'text/plain': { examples: {}, schema: { description: 'Output of the Lua script' } },
          },
          description: '',
        },
      },
      summary: 'Execute Lua script',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/find',
    describeRoute({
      deprecated: false,
      description:
        'This URI can be used to perform a search on the content of the local Orthanc server, in a way that is similar to querying remote DICOM modalities using C-FIND SCU: https://book.orthanc-server.com/users/rest.html#performing-finds-within-orthanc',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description:
                  'JSON array containing either the Orthanc identifiers, or detailed information about the reported resources (if `Expand` argument is `true`)',
              },
            },
          },
          description: '',
        },
      },
      summary: 'Look for local resources',
      tags: ['System'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CaseSensitive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable case-sensitive search for PN value representations (defaults to configuration option `CaseSensitivePN`)',
            }),
          ),
          Expand: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Also retrieve the content of the matching resources, not only their Orthanc identifiers',
            }),
          ),
          Full: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
            }),
          ),
          Level: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
            }),
          ),
          Limit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Limit the number of reported resources' }),
          ),
          Query: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array containing the filter on the values of the DICOM tags',
            }),
          ),
          RequestedTags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of DICOM tags to include in the response (applicable only if "Expand" is set to true).  The tags requested tags are returned in the \'RequestedTags\' field in the response.  Note that, if you are requesting tags that are not listed in the Main Dicom Tags stored in DB, building the response might be slow since Orthanc will need to access the DICOM files.  If not specified, Orthanc will return all Main Dicom Tags to keep backward compatibility with Orthanc prior to 1.11.0.',
            }),
          ),
          Short: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to `true`, report the DICOM tags in hexadecimal format',
            }),
          ),
          Since: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Show only the resources since the provided index (in conjunction with `Limit`)',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/generate-uid',
    describeRoute({
      deprecated: false,
      description: 'Generate a random DICOM identifier',
      responses: {
        '200': {
          content: {
            'text/plain': { examples: {}, schema: { description: 'The generated identifier' } },
          },
          description: '',
        },
      },
      summary: 'Generate an identifier',
      tags: ['System'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ level: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/invalidate-tags',
    describeRoute({
      deprecated: false,
      description:
        'Remove all the attachments of the type "DICOM-as-JSON" that are associated will all the DICOM instances stored in Orthanc. These summaries will be automatically re-created on the next access. This is notably useful after changes to the `Dictionary` configuration option. https://book.orthanc-server.com/faq/orthanc-storage.html#storage-area',
      responses: { '200': { description: '' } },
      summary: 'Invalidate DICOM-as-JSON summaries',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/log-level',
    describeRoute({
      deprecated: false,
      description: 'Get the main log level of Orthanc',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'Possible values: `default`, `verbose` or `trace`' },
            },
          },
          description: '',
        },
      },
      summary: 'Get main log level',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/log-level',
    describeRoute({
      deprecated: false,
      description: 'Set the main log level of Orthanc',
      responses: { '200': { description: '' } },
      summary: 'Set main log level',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/log-level-dicom',
    describeRoute({
      deprecated: false,
      description: 'Get the log level of the log category `dicom`',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'Possible values: `default`, `verbose` or `trace`' },
            },
          },
          description: '',
        },
      },
      summary: 'Get log level for `dicom`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/log-level-dicom',
    describeRoute({
      deprecated: false,
      description: 'Set the log level of the log category `dicom`',
      responses: { '200': { description: '' } },
      summary: 'Set log level for `dicom`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/log-level-generic',
    describeRoute({
      deprecated: false,
      description: 'Get the log level of the log category `generic`',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'Possible values: `default`, `verbose` or `trace`' },
            },
          },
          description: '',
        },
      },
      summary: 'Get log level for `generic`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/log-level-generic',
    describeRoute({
      deprecated: false,
      description: 'Set the log level of the log category `generic`',
      responses: { '200': { description: '' } },
      summary: 'Set log level for `generic`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/log-level-http',
    describeRoute({
      deprecated: false,
      description: 'Get the log level of the log category `http`',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'Possible values: `default`, `verbose` or `trace`' },
            },
          },
          description: '',
        },
      },
      summary: 'Get log level for `http`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/log-level-http',
    describeRoute({
      deprecated: false,
      description: 'Set the log level of the log category `http`',
      responses: { '200': { description: '' } },
      summary: 'Set log level for `http`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/log-level-jobs',
    describeRoute({
      deprecated: false,
      description: 'Get the log level of the log category `jobs`',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'Possible values: `default`, `verbose` or `trace`' },
            },
          },
          description: '',
        },
      },
      summary: 'Get log level for `jobs`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/log-level-jobs',
    describeRoute({
      deprecated: false,
      description: 'Set the log level of the log category `jobs`',
      responses: { '200': { description: '' } },
      summary: 'Set log level for `jobs`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/log-level-lua',
    describeRoute({
      deprecated: false,
      description: 'Get the log level of the log category `lua`',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'Possible values: `default`, `verbose` or `trace`' },
            },
          },
          description: '',
        },
      },
      summary: 'Get log level for `lua`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/log-level-lua',
    describeRoute({
      deprecated: false,
      description: 'Set the log level of the log category `lua`',
      responses: { '200': { description: '' } },
      summary: 'Set log level for `lua`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/log-level-plugins',
    describeRoute({
      deprecated: false,
      description: 'Get the log level of the log category `plugins`',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'Possible values: `default`, `verbose` or `trace`' },
            },
          },
          description: '',
        },
      },
      summary: 'Get log level for `plugins`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/log-level-plugins',
    describeRoute({
      deprecated: false,
      description: 'Set the log level of the log category `plugins`',
      responses: { '200': { description: '' } },
      summary: 'Set log level for `plugins`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/log-level-sqlite',
    describeRoute({
      deprecated: false,
      description: 'Get the log level of the log category `sqlite`',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'Possible values: `default`, `verbose` or `trace`' },
            },
          },
          description: '',
        },
      },
      summary: 'Get log level for `sqlite`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/log-level-sqlite',
    describeRoute({
      deprecated: false,
      description: 'Set the log level of the log category `sqlite`',
      responses: { '200': { description: '' } },
      summary: 'Set log level for `sqlite`',
      tags: ['Logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/lookup',
    describeRoute({
      deprecated: false,
      description:
        'This URI can be used to convert one DICOM identifier to a list of matching Orthanc resources',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: {
                description:
                  'JSON array containing a list of matching Orthanc resources, each item in the list corresponding to a JSON object with the fields `Type`, `ID` and `Path` identifying one DICOM resource that is stored by Orthanc',
              },
            },
          },
          description: '',
        },
      },
      summary: 'Look for DICOM identifiers',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/metrics',
    describeRoute({
      deprecated: false,
      description:
        'Returns a Boolean specifying whether Prometheus metrics are collected and exposed at `/tools/metrics-prometheus`',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: '`1` if metrics are collected, `0` if metrics are disabled' },
            },
          },
          description: '',
        },
      },
      summary: 'Are metrics collected?',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/metrics',
    describeRoute({
      deprecated: false,
      description:
        'Enable or disable the collection and publication of metrics at `/tools/metrics-prometheus`',
      responses: { '200': { description: '' } },
      summary: 'Enable collection of metrics',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/metrics-prometheus',
    describeRoute({
      deprecated: false,
      description:
        'Get usage metrics of Orthanc in the Prometheus file format (OpenMetrics): https://book.orthanc-server.com/users/advanced-rest.html#instrumentation-with-prometheus',
      responses: {
        '200': {
          content: {
            'text/plain': {
              example:
                'orthanc_count_instances 2552 1675430423655\northanc_count_patients 8 1675430423655\northanc_count_series 26 1675430423655\northanc_count_studies 8 1675430423655\northanc_dicom_cache_count 285 1675420129748\northanc_dicom_cache_size 127.721069 1675420129748\northanc_disk_size_mb 1018.65021 1675430423655\northanc_jobs_completed 10 1675430423655\northanc_jobs_failed 0 1675430423655\northanc_jobs_pending 0 1675430423655\northanc_jobs_running 0 1675430423655\northanc_jobs_success 10 1675430423655\northanc_rest_api_active_requests 1 1675430423654\northanc_rest_api_duration_ms 415 1675430412272\northanc_storage_read_duration_ms 0 1675430411860\northanc_uncompressed_size_mb 1018.65021 1675430423655\n',
            },
          },
          description: '',
        },
      },
      summary: 'Get usage metrics',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/now',
    describeRoute({
      deprecated: false,
      description: 'Get UTC time',
      responses: {
        '200': {
          content: {
            'text/plain': { example: '20230203T132024', schema: { description: 'The UTC time' } },
          },
          description: '',
        },
      },
      summary: 'Get UTC time',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/now-local',
    describeRoute({
      deprecated: false,
      description: 'Get local time',
      responses: {
        '200': {
          content: {
            'text/plain': { example: '20230203T132025', schema: { description: 'The local time' } },
          },
          description: '',
        },
      },
      summary: 'Get local time',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/reconstruct',
    describeRoute({
      deprecated: false,
      description:
        'Reconstruct the index of all the tags of all the DICOM instances that are stored in Orthanc. This is notably useful after the deletion of resources whose children resources have inconsistent values with their sibling resources. Beware that this is a highly time-consuming operation, as all the DICOM instances will be parsed again, and as all the Orthanc index will be regenerated. If you have a large database to process, it is advised to use the Housekeeper plugin to perform this action resource by resource',
      responses: { '200': { description: '' } },
      summary: 'Reconstruct all the index',
      tags: ['System'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReconstructFiles: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/reset',
    describeRoute({
      deprecated: false,
      description: 'Restart Orthanc',
      responses: { '200': { description: '' } },
      summary: 'Restart Orthanc',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/shutdown',
    describeRoute({
      deprecated: false,
      description: 'Shutdown Orthanc',
      responses: { '200': { description: '' } },
      summary: 'Shutdown Orthanc',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/unknown-sop-class-accepted',
    describeRoute({
      deprecated: false,
      description:
        'Shall Orthanc C-STORE SCP accept DICOM instances with an unknown SOP class UID?',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: '`1` if accepted, `0` if not accepted' },
            },
          },
          description: '',
        },
      },
      summary: 'Is unknown SOP class accepted?',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tools/unknown-sop-class-accepted',
    describeRoute({
      deprecated: false,
      description:
        'Set whether Orthanc C-STORE SCP should accept DICOM instances with an unknown SOP class UID',
      responses: { '200': { description: '' } },
      summary: 'Set unknown SOP class accepted',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
