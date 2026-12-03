import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const studiesHandler = new Hono()
  .get(
    '/studies',
    describeRoute({
      deprecated: false,
      description: 'List the Orthanc identifiers of all the available DICOM studies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'JSON array containing either the Orthanc identifiers, or detailed information about the reported studies (if `expand` argument is provided)',
                example: [
                  '6c65289b-db2fcb71-7eaf73f4-8e12470c-a4d6d7cf',
                  '6b9e19d9-62094390-5f9ddb01-4a191ae7-9766b715',
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List the available studies',
      tags: ['Studies'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(Schema.String),
          full: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          requestedTags: Schema.optionalKey(Schema.String),
          short: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the DICOM study whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the DICOM study',
                example: {
                  ID: '27f7126f-4f66fb14-03f4081b-f9341db2-53925988',
                  IsStable: true,
                  LastUpdate: '20180414T091532',
                  MainDicomTags: {
                    AccessionNumber: '0',
                    InstitutionName: '7GEFF0GbzqCNo43Yd0,Ibu,zQSSX',
                    ReferringPhysicianName: 'dAEvNTxZJO0E',
                    RequestedProcedureDescription: 'IRM cérébrale, neuro-crâne',
                    StudyDate: '20061201',
                    StudyDescription: 'IRM cérébrale, neuro-crâne',
                    StudyID: '218211405',
                    StudyInstanceUID: '2.16.840.1.113669.632.20.1211.10000357775',
                    StudyTime: '141645.000000',
                  },
                  ParentPatient: '16738bc3-e47ed42a-43ce044c-a3414a45-cb069bd0',
                  PatientMainDicomTags: {
                    PatientBirthDate: '19490301',
                    PatientID: '5Yp0E',
                    PatientName: 'BRAINIX',
                    PatientSex: '0000',
                  },
                  Series: [
                    '635faa23-fd8378ee-d03bce29-ee47c2fb-a65c5509',
                    'dc0216d2-a406a5ad-31ef7a78-113ae9d9-29939f9e',
                    '1e2c125c-411b8e86-3f4fe68e-a7584dd3-c6da78f0',
                    '4baa97c7-d53d3d82-a5eb9403-17ef5a77-4e0efb55',
                    '2ac1316d-3e432022-62eabff2-c59f5475-9b1ac3f8',
                    'ae164c84-e5bd0366-ba937a6d-65414092-f294d6b6',
                    '3ca69615-fcd4a4fb-e5f2cc9d-9c7a49a5-add98bbf',
                  ],
                  Type: 'Study',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get information about some study',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          requestedTags: Schema.optionalKey(Schema.String),
          short: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/studies/:id',
    describeRoute({
      deprecated: false,
      description: 'Delete the DICOM study whose Orthanc identifier is provided in the URL',
      responses: { '200': { description: '' } },
      summary: 'Delete some study',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/anonymize',
    describeRoute({
      deprecated: false,
      description:
        'Start a job that will anonymize all the DICOM instances within the study whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new study, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#anonymization-of-patients-studies-or-series',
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
      summary: 'Anonymize study',
      tags: ['Studies'],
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
  .get(
    '/studies/:id/archive',
    describeRoute({
      deprecated: false,
      description:
        'Synchronously create a ZIP archive containing the DICOM study whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
      responses: {
        '200': {
          content: {
            'application/zip': {
              examples: {},
              schema: { description: 'ZIP file containing the archive' },
            },
          },
          description: '',
        },
      },
      summary: 'Create ZIP archive',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.optionalKey(Schema.String),
          transcode: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/archive',
    describeRoute({
      deprecated: false,
      description:
        'Create a ZIP archive containing the DICOM study whose Orthanc identifier is provided in the URL',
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
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    '/studies/:id/attachments',
    describeRoute({
      deprecated: false,
      description: 'Get the list of attachments that are associated with the given study',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON array containing the names of the attachments',
                example: [],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List attachments',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ full: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name',
    describeRoute({
      deprecated: false,
      description:
        'Get the list of the operations that are available for attachments associated with the given study',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'List of the available operations',
                example: [
                  'compress',
                  'compressed-data',
                  'compressed-md5',
                  'compressed-size',
                  'data',
                  'info',
                  'is-compressed',
                  'md5',
                  'size',
                  'uncompress',
                  'verify-md5',
                  'uuid',
                ],
              },
            },
          },
          description: '',
          headers: {
            ETag: {
              description:
                'Revision of the attachment, to be used in further `PUT` or `DELETE` operations',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'List operations on attachments',
      tags: ['Other'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/studies/:id/attachments/:name',
    describeRoute({
      deprecated: false,
      description:
        'Attach a file to the given DICOM study. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'Empty JSON object in the case of a success' },
            },
          },
          description: '',
        },
      },
      summary: 'Set attachment',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/studies/:id/attachments/:name',
    describeRoute({
      deprecated: false,
      description:
        'Delete an attachment associated with the given DICOM study. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
      responses: { '200': { description: '' } },
      summary: 'Delete attachment',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/attachments/:name/compress',
    describeRoute({
      deprecated: false,
      description: 'Change the compression scheme that is used to store an attachment.',
      responses: { '200': { description: '' } },
      summary: 'Compress attachment',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/compressed-data',
    describeRoute({
      deprecated: false,
      description:
        'Get the (binary) content of one attachment associated with the given study. The attachment will not be decompressed if `StorageCompression` is `true`.',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { examples: {}, schema: { description: 'The attachment' } },
          },
          description: '',
          headers: {
            ETag: {
              description:
                'Revision of the attachment, to be used in further `PUT` or `DELETE` operations',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Get attachment (no decompression)',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/compressed-md5',
    describeRoute({
      deprecated: false,
      description:
        'Get the MD5 hash of one attachment associated with the given study, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'The MD5 of the attachment, as stored on the disk' },
            },
          },
          description: '',
          headers: {
            ETag: {
              description:
                'Revision of the attachment, to be used in further `PUT` or `DELETE` operations',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Get MD5 of attachment on disk',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/compressed-size',
    describeRoute({
      deprecated: false,
      description:
        'Get the size of one attachment associated with the given study, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: 'The size of the attachment, as stored on the disk' },
            },
          },
          description: '',
          headers: {
            ETag: {
              description:
                'Revision of the attachment, to be used in further `PUT` or `DELETE` operations',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Get size of attachment on disk',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/data',
    describeRoute({
      deprecated: false,
      description: 'Get the (binary) content of one attachment associated with the given study',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { examples: {}, schema: { description: 'The attachment' } },
          },
          description: '',
          headers: {
            ETag: {
              description:
                'Revision of the attachment, to be used in further `PUT` or `DELETE` operations',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Get attachment',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/info',
    describeRoute({
      deprecated: false,
      description: 'Get all the information about the attachment associated with the given study',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON object containing the information about the attachment',
                example: {
                  CompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
                  CompressedSize: 526970,
                  ContentType: 1,
                  UncompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
                  UncompressedSize: 526970,
                  Uuid: 'b7c99eb7-229f-464e-8f46-6878c8e79e5c',
                },
              },
            },
          },
          description: '',
          headers: {
            ETag: {
              description:
                'Revision of the attachment, to be used in further `PUT` or `DELETE` operations',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Get info about the attachment',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/is-compressed',
    describeRoute({
      deprecated: false,
      description: 'Test whether the attachment has been stored as a compressed file on the disk.',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: {
                description:
                  '`0` if the attachment was stored uncompressed, `1` if it was compressed',
              },
            },
          },
          description: '',
          headers: {
            ETag: {
              description:
                'Revision of the attachment, to be used in further `PUT` or `DELETE` operations',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Is attachment compressed?',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/md5',
    describeRoute({
      deprecated: false,
      description: 'Get the MD5 hash of one attachment associated with the given study',
      responses: {
        '200': {
          content: {
            'text/plain': { examples: {}, schema: { description: 'The MD5 of the attachment' } },
          },
          description: '',
          headers: {
            ETag: {
              description:
                'Revision of the attachment, to be used in further `PUT` or `DELETE` operations',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Get MD5 of attachment',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/size',
    describeRoute({
      deprecated: false,
      description: 'Get the size of one attachment associated with the given study',
      responses: {
        '200': {
          content: {
            'text/plain': { examples: {}, schema: { description: 'The size of the attachment' } },
          },
          description: '',
          headers: {
            ETag: {
              description:
                'Revision of the attachment, to be used in further `PUT` or `DELETE` operations',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Get size of attachment',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/attachments/:name/uncompress',
    describeRoute({
      deprecated: false,
      description: 'Change the compression scheme that is used to store an attachment.',
      responses: { '200': { description: '' } },
      summary: 'Uncompress attachment',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/attachments/:name/verify-md5',
    describeRoute({
      deprecated: false,
      description: 'Verify that the attachment is not corrupted, by validating its MD5 hash',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: { description: 'On success, a valid JSON object is returned' },
            },
          },
          description: '',
        },
      },
      summary: 'Verify attachment',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/instances',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the child instances of the DICOM study whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON array containing information about the child DICOM instances',
                example: [
                  {
                    FileSize: 527858,
                    FileUuid: '42607af0-e2ca-402a-9cb4-8819a0485dbd',
                    ID: '82cc1a6b-7b05d34e-cd74474b-594f0d43-94f609d8',
                    IndexInSeries: 3,
                    MainDicomTags: {
                      AcquisitionNumber: '3',
                      ImagePositionPatient: '-118.20798927708\\-118.00763136239\\71.7517339810729',
                      InstanceCreationDate: '20061201',
                      InstanceCreationTime: '145313.000000',
                      InstanceNumber: '3',
                      '{...}': '...',
                    },
                    '{...}': '...',
                  },
                  {
                    FileSize: 527858,
                    FileUuid: 'f986a0de-cf3b-4acc-a2ca-ce6a5844ec63',
                    ID: '2fbd6d5f-802f6561-b9d8da32-c54ead16-18a208bd',
                    IndexInSeries: 13,
                    MainDicomTags: {
                      AcquisitionNumber: '3',
                      ImagePositionPatient: '-116.77244740887\\-113.68593889565\\11.9247972592711',
                      InstanceCreationDate: '20061201',
                      InstanceCreationTime: '145313.000000',
                      InstanceNumber: '13',
                      '{...}': '...',
                    },
                    '{...}': '...',
                  },
                  {
                    FileSize: 527858,
                    FileUuid: '64cc6dae-228d-4e60-82ea-34c540a09cfb',
                    ID: '4dbca7c1-f6e1a582-b3196370-0151cac8-19caac8e',
                    IndexInSeries: 17,
                    MainDicomTags: {
                      AcquisitionNumber: '3',
                      ImagePositionPatient: '-116.19823080464\\-111.95726186127\\-12.005976177752',
                      InstanceCreationDate: '20061201',
                      InstanceCreationTime: '145313.000000',
                      InstanceNumber: '17',
                      '{...}': '...',
                    },
                    '{...}': '...',
                  },
                  {
                    FileSize: 527858,
                    FileUuid: '06823b17-6217-4534-b318-4de5c9157c74',
                    ID: '98c6f0c7-e6f9812b-d0a9df8a-97eeaa41-fa891d8e',
                    IndexInSeries: 6,
                    MainDicomTags: {
                      AcquisitionNumber: '3',
                      ImagePositionPatient: '-117.77732664509\\-116.71112352700\\53.8036520108580',
                      InstanceCreationDate: '20061201',
                      InstanceCreationTime: '145313.000000',
                      InstanceNumber: '6',
                      '{...}': '...',
                    },
                    '{...}': '...',
                  },
                  {
                    FileSize: 527858,
                    FileUuid: '7012f4ad-e1f7-49a8-95e0-5050227b4090',
                    ID: 'c25f4e48-8f7d737e-3dbeafb5-f1563a30-eddf816c',
                    IndexInSeries: 20,
                    MainDicomTags: {
                      AcquisitionNumber: '3',
                      ImagePositionPatient: '-115.76756829186\\-110.66075450272\\-29.954057492315',
                      InstanceCreationDate: '20061201',
                      InstanceCreationTime: '145313.000000',
                      InstanceNumber: '20',
                      '{...}': '...',
                    },
                    '{...}': '...',
                  },
                  '...',
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get child instances',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          requestedTags: Schema.optionalKey(Schema.String),
          short: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/instances-tags',
    describeRoute({
      deprecated: false,
      description:
        'Get the tags of all the child instances of the DICOM study whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
                example: {
                  '00330d0f-911e5e8d-1e305bae-e5c53b73-d2a49298': {
                    '0008,0005': {
                      Name: 'SpecificCharacterSet',
                      Type: 'String',
                      Value: 'ISO_IR 100',
                    },
                    '0008,0008': {
                      Name: 'ImageType',
                      Type: 'String',
                      Value: 'ORIGINAL\\PRIMARY\\M_SE\\M\\SE',
                    },
                    '0008,0012': {
                      Name: 'InstanceCreationDate',
                      Type: 'String',
                      Value: '20061201',
                    },
                    '0008,0013': {
                      Name: 'InstanceCreationTime',
                      Type: 'String',
                      Value: '145331.000000',
                    },
                    '0008,0014': {
                      Name: 'InstanceCreatorUID',
                      Type: 'String',
                      Value: '1.3.46.670589.11.8743.5',
                    },
                    '{...}': '...',
                  },
                  '00402ce7-ac05c687-4d0839bc-cecd4fad-3d1b7eed': {
                    '0008,0005': {
                      Name: 'SpecificCharacterSet',
                      Type: 'String',
                      Value: 'ISO_IR 100',
                    },
                    '0008,0008': {
                      Name: 'ImageType',
                      Type: 'String',
                      Value: 'ORIGINAL\\PRIMARY\\M_FFE\\M\\FFE',
                    },
                    '0008,0012': {
                      Name: 'InstanceCreationDate',
                      Type: 'String',
                      Value: '20061201',
                    },
                    '0008,0013': {
                      Name: 'InstanceCreationTime',
                      Type: 'String',
                      Value: '145326.000000',
                    },
                    '0008,0014': {
                      Name: 'InstanceCreatorUID',
                      Type: 'String',
                      Value: '1.3.46.670589.11.8743.5',
                    },
                    '{...}': '...',
                  },
                  '00ffd506-6460663a-cda9bddc-a0090c47-145ba829': {
                    '0008,0005': {
                      Name: 'SpecificCharacterSet',
                      Type: 'String',
                      Value: 'ISO_IR 100',
                    },
                    '0008,0008': {
                      Name: 'ImageType',
                      Type: 'String',
                      Value: 'ORIGINAL\\PRIMARY\\M_FFE\\M\\FFE',
                    },
                    '0008,0012': {
                      Name: 'InstanceCreationDate',
                      Type: 'String',
                      Value: '20061201',
                    },
                    '0008,0013': {
                      Name: 'InstanceCreationTime',
                      Type: 'String',
                      Value: '145346.000000',
                    },
                    '0008,0014': {
                      Name: 'InstanceCreatorUID',
                      Type: 'String',
                      Value: '1.3.46.670589.11.8743.5',
                    },
                    '{...}': '...',
                  },
                  '01a6ffdc-335f82a7-c79360c2-2e6bbc35-d24ca33d': {
                    '0008,0005': {
                      Name: 'SpecificCharacterSet',
                      Type: 'String',
                      Value: 'ISO_IR 100',
                    },
                    '0008,0008': {
                      Name: 'ImageType',
                      Type: 'String',
                      Value: 'ORIGINAL\\PRIMARY\\M_SE\\M\\SE',
                    },
                    '0008,0012': {
                      Name: 'InstanceCreationDate',
                      Type: 'String',
                      Value: '20061201',
                    },
                    '0008,0013': {
                      Name: 'InstanceCreationTime',
                      Type: 'String',
                      Value: '145313.000000',
                    },
                    '0008,0014': {
                      Name: 'InstanceCreatorUID',
                      Type: 'String',
                      Value: '1.3.46.670589.11.8743.5',
                    },
                    '{...}': '...',
                  },
                  '0577c66f-25d7cc30-bb763c60-53bb7ba0-72c8b018': {
                    '0008,0005': {
                      Name: 'SpecificCharacterSet',
                      Type: 'String',
                      Value: 'ISO_IR 100',
                    },
                    '0008,0008': {
                      Name: 'ImageType',
                      Type: 'String',
                      Value: 'ORIGINAL\\PRIMARY\\M_FFE\\M\\FFE',
                    },
                    '0008,0012': {
                      Name: 'InstanceCreationDate',
                      Type: 'String',
                      Value: '20061201',
                    },
                    '0008,0013': {
                      Name: 'InstanceCreationTime',
                      Type: 'String',
                      Value: '145346.000000',
                    },
                    '0008,0014': {
                      Name: 'InstanceCreatorUID',
                      Type: 'String',
                      Value: '1.3.46.670589.11.8743.5',
                    },
                    '{...}': '...',
                  },
                  '{...}': '...',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get tags of instances',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ignore-length': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          short: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          simplify: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/media',
    describeRoute({
      deprecated: false,
      description:
        'Synchronously create a DICOMDIR media containing the DICOM study whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
      responses: {
        '200': {
          content: {
            'application/zip': {
              examples: {},
              schema: { description: 'ZIP file containing the archive' },
            },
          },
          description: '',
        },
      },
      summary: 'Create DICOMDIR media',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          extended: Schema.optionalKey(Schema.String),
          filename: Schema.optionalKey(Schema.String),
          transcode: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/media',
    describeRoute({
      deprecated: false,
      description:
        'Create a DICOMDIR media containing the DICOM study whose Orthanc identifier is provided in the URL',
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
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    '/studies/:id/merge',
    describeRoute({
      deprecated: false,
      description:
        'Start a new job so as to move some DICOM resources into the DICOM study whose Orthanc identifier is provided in the URL: https://book.orthanc-server.com/users/anonymization.html#merging',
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
      summary: 'Merge study',
      tags: ['Studies'],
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
          KeepSource: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, instructs Orthanc to keep a copy of the original resources in their source study. By default, the original resources are deleted from Orthanc.',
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
            Schema.Array(Schema.String).annotate({
              description:
                'The list of DICOM resources (studies, series, and/or instances) to be merged into the study of interest (mandatory option)',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/metadata',
    describeRoute({
      deprecated: false,
      description: 'Get the list of metadata that are associated with the given study',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
                example: ['LastUpdate'],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List metadata',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/metadata/:name',
    describeRoute({
      deprecated: false,
      description: 'Get the value of a metadata that is associated with the given study',
      responses: {
        '200': {
          content: {
            'text/plain': { examples: {}, schema: { description: 'Value of the metadata' } },
          },
          description: '',
          headers: {
            ETag: {
              description:
                'Revision of the metadata, to be used in further `PUT` or `DELETE` operations',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Get metadata',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/studies/:id/metadata/:name',
    describeRoute({
      deprecated: false,
      description:
        'Set the value of some metadata in the given DICOM study. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
      responses: { '200': { description: '' } },
      summary: 'Set metadata',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/studies/:id/metadata/:name',
    describeRoute({
      deprecated: false,
      description:
        'Delete some metadata associated with the given DICOM study. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
      responses: { '200': { description: '' } },
      summary: 'Delete metadata',
      tags: ['Studies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/modify',
    describeRoute({
      deprecated: false,
      description:
        'Start a job that will modify all the DICOM instances within the study whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new study, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#modification-of-studies-or-series',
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
      summary: 'Modify study',
      tags: ['Studies'],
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
  .get(
    '/studies/:id/module',
    describeRoute({
      deprecated: false,
      description:
        'Get the study module of the DICOM study whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the DICOM study',
                example: {
                  '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20061201' },
                  '0008,0030': { Name: 'StudyTime', Type: 'String', Value: '141645.000000' },
                  '0008,0050': { Name: 'AccessionNumber', Type: 'String', Value: '0' },
                  '0008,0090': {
                    Name: 'ReferringPhysicianName',
                    Type: 'String',
                    Value: 'dAEvNTxZJO0E',
                  },
                  '0008,1030': {
                    Name: 'StudyDescription',
                    Type: 'String',
                    Value: 'IRM cérébrale, neuro-crâne',
                  },
                  '0008,1032': {
                    Name: 'ProcedureCodeSequence',
                    Type: 'Sequence',
                    Value: [
                      {
                        '0008,0100': { Name: 'CodeValue', Type: 'String', Value: 'IRMCEREB' },
                        '0008,0102': {
                          Name: 'CodingSchemeDesignator',
                          Type: 'String',
                          Value: 'XPLORE',
                        },
                        '0008,0104': {
                          Name: 'CodeMeaning',
                          Type: 'String',
                          Value: 'IRM cérébrale, neuro-crâne',
                        },
                        '0008,010b': {
                          Name: 'ContextGroupExtensionFlag',
                          Type: 'String',
                          Value: 'N',
                        },
                      },
                    ],
                  },
                  '0008,1110': {
                    Name: 'ReferencedStudySequence',
                    Type: 'Sequence',
                    Value: [
                      {
                        '0008,1150': {
                          Name: 'ReferencedSOPClassUID',
                          Type: 'String',
                          Value: '1.2.840.10008.3.1.2.3.1',
                        },
                        '0008,1155': {
                          Name: 'ReferencedSOPInstanceUID',
                          Type: 'String',
                          Value: '2.16.840.1.113669.632.20.1211.10000357775',
                        },
                      },
                    ],
                  },
                  '0020,000d': {
                    Name: 'StudyInstanceUID',
                    Type: 'String',
                    Value: '2.16.840.1.113669.632.20.1211.10000357775',
                  },
                  '0020,0010': { Name: 'StudyID', Type: 'String', Value: '218211405' },
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get study module',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ignore-length': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          short: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          simplify: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/module-patient',
    describeRoute({
      deprecated: false,
      description:
        'Get the patient module of the DICOM study whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the DICOM study',
                example: {
                  '0010,0010': { Name: 'PatientName', Type: 'String', Value: 'BRAINIX' },
                  '0010,0020': { Name: 'PatientID', Type: 'String', Value: '5Yp0E' },
                  '0010,0030': { Name: 'PatientBirthDate', Type: 'String', Value: '19490301' },
                  '0010,0040': { Name: 'PatientSex', Type: 'String', Value: '0000' },
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get patient module of study',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ignore-length': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          short: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          simplify: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/patient',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the parent patient of the DICOM study whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the parent DICOM patient',
                example: {
                  ID: '16738bc3-e47ed42a-43ce044c-a3414a45-cb069bd0',
                  IsStable: true,
                  LastUpdate: '20180414T091532',
                  MainDicomTags: {
                    PatientBirthDate: '19490301',
                    PatientID: '5Yp0E',
                    PatientName: 'BRAINIX',
                    PatientSex: '0000',
                  },
                  Studies: ['27f7126f-4f66fb14-03f4081b-f9341db2-53925988'],
                  Type: 'Patient',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get parent patient',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          requestedTags: Schema.optionalKey(Schema.String),
          short: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/reconstruct',
    describeRoute({
      deprecated: false,
      description:
        'Reconstruct the main DICOM tags in DB of the study whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
      responses: { '200': { description: '' } },
      summary: 'Reconstruct tags & optionally files of study',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
  .get(
    '/studies/:id/series',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the child series of the DICOM study whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON array containing information about the child DICOM series',
                example: [
                  {
                    ExpectedNumberOfInstances: null,
                    ID: '635faa23-fd8378ee-d03bce29-ee47c2fb-a65c5509',
                    Instances: [
                      'ed8aacd6-5d2cfad4-9e1a2f77-edf1cee5-8f3bdde0',
                      '7a93b85e-5956dbf9-894c1f27-dc73112f-4cbcda70',
                      '065baa49-a7b4e4a0-e7468f1d-e9b5bca8-56316fa2',
                      'ca69bc1a-a4fcc0a8-9e6828b0-c816dbaa-240fdc45',
                      'edd8ff85-9805d97a-2375f736-40662993-aef40418',
                      '...',
                    ],
                    IsStable: true,
                    LastUpdate: '20180414T091528',
                    '{...}': '...',
                  },
                  {
                    ExpectedNumberOfInstances: null,
                    ID: 'dc0216d2-a406a5ad-31ef7a78-113ae9d9-29939f9e',
                    Instances: [
                      '2cd73574-190bb147-0a86bcca-68c75104-d22f09dd',
                      'ff95b7c0-d14e3e42-d642eacd-281cb07c-4e0bbc8b',
                      '22384bf2-0bbe7bdb-013f6ff2-f7834e9f-3d8754bf',
                      '3e50a403-17c8ce10-6e0234e3-a8bed1bf-3dbc54ee',
                      '3db0ed84-61a28da4-72a52d5a-3f7daa77-b81ddf17',
                      '...',
                    ],
                    IsStable: true,
                    LastUpdate: '20180414T091530',
                    '{...}': '...',
                  },
                  {
                    ExpectedNumberOfInstances: null,
                    ID: '1e2c125c-411b8e86-3f4fe68e-a7584dd3-c6da78f0',
                    Instances: [
                      '2db53a93-91179cd5-f2080c32-c9b156ec-b8f65fa7',
                      '9058e01a-31a7d982-1691e575-a8607d94-29a9aaca',
                      '40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c',
                      '144ca294-6e759cfb-e14e3404-e78a0a29-1dd3273c',
                      '3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed',
                      '...',
                    ],
                    IsStable: true,
                    LastUpdate: '20180414T091530',
                    '{...}': '...',
                  },
                  {
                    ExpectedNumberOfInstances: null,
                    ID: '4baa97c7-d53d3d82-a5eb9403-17ef5a77-4e0efb55',
                    Instances: [
                      '9b41ef96-b4031ffc-b1b7ea5d-8a38d55d-fe804601',
                      '8137542c-069dd229-d0226fba-f8c571cd-19c7b61a',
                      '985681e7-99cd2ce5-f7d79f12-27bfc29f-0e5a4d72',
                      'f0b9f0ab-110181f8-ce83a1a2-4d8eb2c9-0b682503',
                      'ef13019a-9edf339d-395d8632-558518bf-b82b1b21',
                      '...',
                    ],
                    IsStable: true,
                    LastUpdate: '20180414T091531',
                    '{...}': '...',
                  },
                  {
                    ExpectedNumberOfInstances: null,
                    ID: '2ac1316d-3e432022-62eabff2-c59f5475-9b1ac3f8',
                    Instances: [
                      '61eeef27-cb5515a3-0860ab44-90125207-a56e6883',
                      '18bc4146-4bb09c43-e4080c80-19bfc186-6b3d7272',
                      '00402ce7-ac05c687-4d0839bc-cecd4fad-3d1b7eed',
                      'ea902bf2-6dc22ee9-e962333a-7ce2c27f-d684977e',
                      '8371936f-4141219a-ca7d69df-0d82697e-271eef91',
                      '...',
                    ],
                    IsStable: true,
                    LastUpdate: '20180414T091531',
                    '{...}': '...',
                  },
                  '...',
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get child series',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          requestedTags: Schema.optionalKey(Schema.String),
          short: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/shared-tags',
    describeRoute({
      deprecated: false,
      description:
        'Extract the DICOM tags whose value is constant across all the child instances of the DICOM study whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON object containing the values of the DICOM tags',
                example: {
                  '0008,0005': {
                    Name: 'SpecificCharacterSet',
                    Type: 'String',
                    Value: 'ISO_IR 100',
                  },
                  '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20061201' },
                  '0008,0014': {
                    Name: 'InstanceCreatorUID',
                    Type: 'String',
                    Value: '1.3.46.670589.11.8743.5',
                  },
                  '0008,0016': {
                    Name: 'SOPClassUID',
                    Type: 'String',
                    Value: '1.2.840.10008.5.1.4.1.1.4',
                  },
                  '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20061201' },
                  '{...}': '...',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get shared tags',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          short: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          simplify: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/split',
    describeRoute({
      deprecated: false,
      description:
        'Start a new job so as to split the DICOM study whose Orthanc identifier is provided in the URL, by taking some of its children series or instances out of it and putting them into a brand new study (this new study is created by setting the `StudyInstanceUID` tag to a random identifier): https://book.orthanc-server.com/users/anonymization.html#splitting',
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
      summary: 'Split study',
      tags: ['Studies'],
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
          Instances: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of instances to be separated from the parent study. These instances must all be children of the same source study, that is specified in the URI.',
            }),
          ),
          KeepSource: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, instructs Orthanc to keep a copy of the original series/instances in the source study. By default, the original series/instances are deleted from Orthanc.',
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
          Remove: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of tags that must be removed in the new study (from the same modules as in the `Replace` option)',
            }),
          ),
          Replace: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Associative array to change the value of some DICOM tags in the new study. These tags must be part of the "Patient Module Attributes" or the "General Study Module Attributes", as specified by the DICOM 2011 standard in Tables C.7-1 and C.7-3.',
            }),
          ),
          Series: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of series to be separated from the parent study. These series must all be children of the same source study, that is specified in the URI.',
            }),
          ),
          Synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/statistics',
    describeRoute({
      deprecated: false,
      description: 'Get statistics about the given study',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    CountInstances: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Number of child instances within this study',
                      }),
                    ),
                    CountSeries: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Number of child series within this study',
                      }),
                    ),
                    DicomDiskSize: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Size on the disk of the DICOM instances associated with the study, expressed in bytes',
                      }),
                    ),
                    DicomDiskSizeMB: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Size on the disk of the DICOM instances associated with the study, expressed in megabytes (MB)',
                      }),
                    ),
                    DicomUncompressedSize: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Size on the disk of the uncompressed DICOM instances associated with the study, expressed in bytes',
                      }),
                    ),
                    DicomUncompressedSizeMB: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Size on the disk of the uncompressed DICOM instances associated with the study, expressed in megabytes (MB)',
                      }),
                    ),
                    DiskSize: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Size of the study on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
                      }),
                    ),
                    DiskSizeMB: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Size of the study on the disk, expressed in megabytes (MB)',
                      }),
                    ),
                    UncompressedSize: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Size of the study after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
                      }),
                    ),
                    UncompressedSizeMB: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Size of the study after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
                      }),
                    ),
                  }).annotate({
                    description: '',
                    jsonSchemaExamples: [
                      {
                        CountInstances: 232,
                        CountSeries: 7,
                        DicomDiskSize: '68153234',
                        DicomDiskSizeMB: 64,
                        DicomUncompressedSize: '68153234',
                        DicomUncompressedSizeMB: 64,
                        DiskSize: '72203548',
                        DiskSizeMB: 68,
                        UncompressedSize: '72203548',
                        UncompressedSizeMB: 68,
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get study statistics',
      tags: ['Studies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
