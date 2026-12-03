import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const patientsHandler = new Hono()
  .get(
    '/patients',
    describeRoute({
      deprecated: false,
      description: 'List the Orthanc identifiers of all the available DICOM patients',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'JSON array containing either the Orthanc identifiers, or detailed information about the reported patients (if `expand` argument is provided)',
                example: [
                  '0946fcb6-cf12ab43-bad958c1-bf057ad5-0fc6f54c',
                  'da39a3ee-5e6b4b0d-3255bfef-95601890-afd80709',
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List the available patients',
      tags: ['Patients'],
    }),
    validator(
      'query',
      type({
        'expand?': 'string',
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'requestedTags?': 'string',
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'since?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the DICOM patient whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the DICOM patient',
                example: {
                  ID: '46e6332c-677825b6-202fcf7c-f787bc5f-7b07c382',
                  IsStable: true,
                  LastUpdate: '20180414T091542',
                  MainDicomTags: { PatientID: 'SOtNwu', PatientName: 'INCISIX' },
                  Studies: ['e98b9ac7-dd31ac40-ff046cb2-f0400d30-12f81d85'],
                  Type: 'Patient',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get information about some patient',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'requestedTags?': 'string',
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/patients/:id',
    describeRoute({
      deprecated: false,
      description: 'Delete the DICOM patient whose Orthanc identifier is provided in the URL',
      responses: { '200': { description: '' } },
      summary: 'Delete some patient',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patients/:id/anonymize',
    describeRoute({
      deprecated: false,
      description:
        'Start a job that will anonymize all the DICOM instances within the patient whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new patient, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#anonymization-of-patients-studies-or-series',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                type({
                  'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
                  'Path?': type('string').describe(
                    'In asynchronous mode, path to access the job in the REST API',
                  ),
                }).describe(''),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Anonymize patient',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'DicomVersion?': type('string').describe(
          'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
        ),
        'Force?': type('boolean').describe(
          'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
        ),
        'Keep?': type('string[]').describe(
          'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
        ),
        'KeepPrivateTags?': type('boolean').describe(
          'Keep the private tags from the DICOM instances (defaults to `false`)',
        ),
        'KeepSource?': type('boolean').describe(
          'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'PrivateCreator?': type('string').describe(
          'The private creator to be used for private tags in `Replace`',
        ),
        'Remove?': type('string[]').describe(
          'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
        ),
        'Replace?': type({}).describe(
          'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/archive',
    describeRoute({
      deprecated: false,
      description:
        'Synchronously create a ZIP archive containing the DICOM patient whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'filename?': 'string', 'transcode?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patients/:id/archive',
    describeRoute({
      deprecated: false,
      description:
        'Create a ZIP archive containing the DICOM patient whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                type({
                  'ID?': type('string').describe('Identifier of the job'),
                  'Path?': type('string').describe('Path to access the job in the REST API'),
                }).describe(
                  'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/attachments',
    describeRoute({
      deprecated: false,
      description: 'Get the list of attachments that are associated with the given patient',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'full?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/attachments/:name',
    describeRoute({
      deprecated: false,
      description:
        'Get the list of the operations that are available for attachments associated with the given patient',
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
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/patients/:id/attachments/:name',
    describeRoute({
      deprecated: false,
      description:
        'Attach a file to the given DICOM patient. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/patients/:id/attachments/:name',
    describeRoute({
      deprecated: false,
      description:
        'Delete an attachment associated with the given DICOM patient. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
      responses: { '200': { description: '' } },
      summary: 'Delete attachment',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patients/:id/attachments/:name/compress',
    describeRoute({
      deprecated: false,
      description: 'Change the compression scheme that is used to store an attachment.',
      responses: { '200': { description: '' } },
      summary: 'Compress attachment',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/attachments/:name/compressed-data',
    describeRoute({
      deprecated: false,
      description:
        'Get the (binary) content of one attachment associated with the given patient. The attachment will not be decompressed if `StorageCompression` is `true`.',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/attachments/:name/compressed-md5',
    describeRoute({
      deprecated: false,
      description:
        'Get the MD5 hash of one attachment associated with the given patient, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/attachments/:name/compressed-size',
    describeRoute({
      deprecated: false,
      description:
        'Get the size of one attachment associated with the given patient, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/attachments/:name/data',
    describeRoute({
      deprecated: false,
      description: 'Get the (binary) content of one attachment associated with the given patient',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/attachments/:name/info',
    describeRoute({
      deprecated: false,
      description: 'Get all the information about the attachment associated with the given patient',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/attachments/:name/is-compressed',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/attachments/:name/md5',
    describeRoute({
      deprecated: false,
      description: 'Get the MD5 hash of one attachment associated with the given patient',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/attachments/:name/size',
    describeRoute({
      deprecated: false,
      description: 'Get the size of one attachment associated with the given patient',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patients/:id/attachments/:name/uncompress',
    describeRoute({
      deprecated: false,
      description: 'Change the compression scheme that is used to store an attachment.',
      responses: { '200': { description: '' } },
      summary: 'Uncompress attachment',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patients/:id/attachments/:name/verify-md5',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/instances',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the child instances of the DICOM patient whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON array containing information about the child DICOM instances',
                example: [
                  {
                    FileSize: 526866,
                    FileUuid: 'c14b2b87-53e2-420b-baf9-020cae34fedf',
                    ID: 'e3dfd688-80e4743a-29c45f90-371ec4a4-04d18ae5',
                    IndexInSeries: 137,
                    MainDicomTags: {
                      AcquisitionNumber: '3',
                      ImagePositionPatient: '-96.3193359375\\-249.3193359375\\62',
                      InstanceNumber: '137',
                      SOPInstanceUID: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014881',
                    },
                    '{...}': '...',
                  },
                  {
                    FileSize: 526870,
                    FileUuid: '27cdb02f-500f-4b37-9ca1-058d8d4f649a',
                    ID: '4fecddf1-518346e4-4f30176b-c453b3d8-65899230',
                    IndexInSeries: 114,
                    MainDicomTags: {
                      AcquisitionNumber: '3',
                      ImagePositionPatient: '-96.3193359375\\-249.3193359375\\73.5',
                      InstanceNumber: '114',
                      SOPInstanceUID: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014858',
                    },
                    '{...}': '...',
                  },
                  {
                    FileSize: 526868,
                    FileUuid: '5a6334a8-e050-47e5-8832-531ee62aa9a7',
                    ID: 'c9a55bc1-9e98ba4b-bc455dc3-24c4c525-1b171b6c',
                    IndexInSeries: 66,
                    MainDicomTags: {
                      AcquisitionNumber: '3',
                      ImagePositionPatient: '-96.3193359375\\-249.3193359375\\97.5',
                      InstanceNumber: '66',
                      SOPInstanceUID: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014810',
                    },
                    '{...}': '...',
                  },
                  {
                    FileSize: 526866,
                    FileUuid: 'e6c09e08-8284-4416-a90f-67a7dc9f68f0',
                    ID: '135cca6f-4c099fdd-afc99251-f58a819b-5a0222eb',
                    IndexInSeries: 161,
                    MainDicomTags: {
                      AcquisitionNumber: '3',
                      ImagePositionPatient: '-96.3193359375\\-249.3193359375\\50',
                      InstanceNumber: '161',
                      SOPInstanceUID: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014905',
                    },
                    '{...}': '...',
                  },
                  {
                    FileSize: 526866,
                    FileUuid: '9eb33412-d1e9-4bb0-879b-5501db81d574',
                    ID: '719d58b1-2a259486-7cc5919d-68a2bd30-da2cd290',
                    IndexInSeries: 61,
                    MainDicomTags: {
                      AcquisitionNumber: '3',
                      ImagePositionPatient: '-96.3193359375\\-249.3193359375\\100',
                      InstanceNumber: '61',
                      SOPInstanceUID: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014805',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'requestedTags?': 'string',
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/instances-tags',
    describeRoute({
      deprecated: false,
      description:
        'Get the tags of all the child instances of the DICOM patient whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
                example: {
                  '011ead8d-f2508edd-da315604-80b002df-e678b796': {
                    '0008,0005': {
                      Name: 'SpecificCharacterSet',
                      Type: 'String',
                      Value: 'ISO_IR 100',
                    },
                    '0008,0008': {
                      Name: 'ImageType',
                      Type: 'String',
                      Value: 'ORIGINAL\\PRIMARY\\AXIAL\\CT_SOM5 SPI',
                    },
                    '0008,0016': {
                      Name: 'SOPClassUID',
                      Type: 'String',
                      Value: '1.2.840.10008.5.1.4.1.1.2',
                    },
                    '0008,0018': {
                      Name: 'SOPInstanceUID',
                      Type: 'String',
                      Value: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014840',
                    },
                    '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
                    '{...}': '...',
                  },
                  '01252811-30d1c47b-a8c03da5-73177742-48495192': {
                    '0008,0005': {
                      Name: 'SpecificCharacterSet',
                      Type: 'String',
                      Value: 'ISO_IR 100',
                    },
                    '0008,0008': {
                      Name: 'ImageType',
                      Type: 'String',
                      Value: 'ORIGINAL\\PRIMARY\\AXIAL\\CT_SOM5 SPI',
                    },
                    '0008,0016': {
                      Name: 'SOPClassUID',
                      Type: 'String',
                      Value: '1.2.840.10008.5.1.4.1.1.2',
                    },
                    '0008,0018': {
                      Name: 'SOPInstanceUID',
                      Type: 'String',
                      Value: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014790',
                    },
                    '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
                    '{...}': '...',
                  },
                  '04a30982-835a4b0a-3082b997-060f01f5-071a0f8d': {
                    '0008,0005': {
                      Name: 'SpecificCharacterSet',
                      Type: 'String',
                      Value: 'ISO_IR 100',
                    },
                    '0008,0008': {
                      Name: 'ImageType',
                      Type: 'String',
                      Value: 'ORIGINAL\\PRIMARY\\AXIAL\\CT_SOM5 SPI',
                    },
                    '0008,0016': {
                      Name: 'SOPClassUID',
                      Type: 'String',
                      Value: '1.2.840.10008.5.1.4.1.1.2',
                    },
                    '0008,0018': {
                      Name: 'SOPInstanceUID',
                      Type: 'String',
                      Value: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014760',
                    },
                    '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
                    '{...}': '...',
                  },
                  '04efd8b9-2ae1f3db-deb0f226-e3267002-6cd8fa3c': {
                    '0008,0005': {
                      Name: 'SpecificCharacterSet',
                      Type: 'String',
                      Value: 'ISO_IR 100',
                    },
                    '0008,0008': {
                      Name: 'ImageType',
                      Type: 'String',
                      Value: 'ORIGINAL\\PRIMARY\\AXIAL\\CT_SOM5 SPI',
                    },
                    '0008,0016': {
                      Name: 'SOPClassUID',
                      Type: 'String',
                      Value: '1.2.840.10008.5.1.4.1.1.2',
                    },
                    '0008,0018': {
                      Name: 'SOPInstanceUID',
                      Type: 'String',
                      Value: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014832',
                    },
                    '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
                    '{...}': '...',
                  },
                  '0df992f4-0a841d5c-aeb8cdda-9c1a0573-dbd49c3f': {
                    '0008,0005': {
                      Name: 'SpecificCharacterSet',
                      Type: 'String',
                      Value: 'ISO_IR 100',
                    },
                    '0008,0008': {
                      Name: 'ImageType',
                      Type: 'String',
                      Value: 'ORIGINAL\\PRIMARY\\AXIAL\\CT_SOM5 SPI',
                    },
                    '0008,0016': {
                      Name: 'SOPClassUID',
                      Type: 'String',
                      Value: '1.2.840.10008.5.1.4.1.1.2',
                    },
                    '0008,0018': {
                      Name: 'SOPInstanceUID',
                      Type: 'String',
                      Value: '1.3.12.2.1107.5.1.4.54693.30000006053107175587500014882',
                    },
                    '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'ignore-length?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/media',
    describeRoute({
      deprecated: false,
      description:
        'Synchronously create a DICOMDIR media containing the DICOM patient whose Orthanc identifier is provided in the URL. This flavor is synchronous, which might *not* be desirable to archive large amount of data, as it might lead to network timeouts. Prefer the asynchronous version using `POST` method.',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({ 'extended?': 'string', 'filename?': 'string', 'transcode?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patients/:id/media',
    describeRoute({
      deprecated: false,
      description:
        'Create a DICOMDIR media containing the DICOM patient whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                type({
                  'ID?': type('string').describe('Identifier of the job'),
                  'Path?': type('string').describe('Path to access the job in the REST API'),
                }).describe(
                  'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'Asynchronous?': type('boolean').describe(
          'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
        ),
        'Extended?': type('boolean').describe(
          'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/metadata',
    describeRoute({
      deprecated: false,
      description: 'Get the list of metadata that are associated with the given patient',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/metadata/:name',
    describeRoute({
      deprecated: false,
      description: 'Get the value of a metadata that is associated with the given patient',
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
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/patients/:id/metadata/:name',
    describeRoute({
      deprecated: false,
      description:
        'Set the value of some metadata in the given DICOM patient. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
      responses: { '200': { description: '' } },
      summary: 'Set metadata',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/patients/:id/metadata/:name',
    describeRoute({
      deprecated: false,
      description:
        'Delete some metadata associated with the given DICOM patient. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
      responses: { '200': { description: '' } },
      summary: 'Delete metadata',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    validator('header', type({ 'if-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patients/:id/modify',
    describeRoute({
      deprecated: false,
      description:
        'Start a job that will modify all the DICOM instances within the patient whose identifier is provided in the URL. The modified DICOM instances will be stored into a brand new patient, whose Orthanc identifiers will be returned by the job. https://book.orthanc-server.com/users/anonymization.html#modification-of-studies-or-series',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                type({
                  'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
                  'Path?': type('string').describe(
                    'In asynchronous mode, path to access the job in the REST API',
                  ),
                }).describe(''),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Modify patient',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'Asynchronous?': type('boolean').describe(
          'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        ),
        'Force?': type('boolean').describe(
          'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
        ),
        'Keep?': type('string[]').describe(
          'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
        ),
        'KeepSource?': type('boolean').describe(
          'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
        ),
        'Permissive?': type('boolean').describe(
          'If `true`, ignore errors during the individual steps of the job.',
        ),
        'Priority?': type('number').describe(
          'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
        ),
        'PrivateCreator?': type('string').describe(
          'The private creator to be used for private tags in `Replace`',
        ),
        'Remove?': type('string[]').describe(
          'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
        ),
        'RemovePrivateTags?': type('boolean').describe(
          'Remove the private tags from the DICOM instances (defaults to `false`)',
        ),
        'Replace?': type({}).describe(
          'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
        ),
        'Synchronous?': type('boolean').describe(
          'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
        ),
        'Transcode?': type('string').describe(
          'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/module',
    describeRoute({
      deprecated: false,
      description:
        'Get the patient module of the DICOM patient whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the DICOM patient',
                example: {
                  '0010,0010': { Name: 'PatientName', Type: 'String', Value: 'INCISIX' },
                  '0010,0020': { Name: 'PatientID', Type: 'String', Value: 'SOtNwu' },
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get patient module',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'ignore-length?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/protected',
    describeRoute({
      deprecated: false,
      description: 'Is the patient protected against recycling?',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: { description: '`1` if protected, `0` if not protected' },
            },
          },
          description: '',
        },
      },
      summary: 'Is the patient protected against recycling?',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/patients/:id/protected',
    describeRoute({
      deprecated: false,
      description: 'Check out configuration options `MaximumStorageSize` and `MaximumPatientCount`',
      responses: { '200': { description: '' } },
      summary: 'Protect one patient against recycling',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/patients/:id/reconstruct',
    describeRoute({
      deprecated: false,
      description:
        'Reconstruct the main DICOM tags in DB of the patient whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
      responses: { '200': { description: '' } },
      summary: 'Reconstruct tags & optionally files of patient',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'ReconstructFiles?': type('boolean').describe(
          "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/series',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the child series of the DICOM patient whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON array containing information about the child DICOM series',
                example: [
                  {
                    ExpectedNumberOfInstances: null,
                    ID: '52cc572c-3ee31930-c4b6d5e7-16c786dc-97bc209b',
                    Instances: [
                      'e3dfd688-80e4743a-29c45f90-371ec4a4-04d18ae5',
                      '4fecddf1-518346e4-4f30176b-c453b3d8-65899230',
                      'c9a55bc1-9e98ba4b-bc455dc3-24c4c525-1b171b6c',
                      '135cca6f-4c099fdd-afc99251-f58a819b-5a0222eb',
                      '719d58b1-2a259486-7cc5919d-68a2bd30-da2cd290',
                      '...',
                    ],
                    IsStable: true,
                    LastUpdate: '20180414T091542',
                    '{...}': '...',
                  },
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get child series',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'requestedTags?': 'string',
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/shared-tags',
    describeRoute({
      deprecated: false,
      description:
        'Extract the DICOM tags whose value is constant across all the child instances of the DICOM patient whose Orthanc identifier is provided in the URL',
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
                  '0008,0008': {
                    Name: 'ImageType',
                    Type: 'String',
                    Value: 'ORIGINAL\\PRIMARY\\AXIAL\\CT_SOM5 SPI',
                  },
                  '0008,0016': {
                    Name: 'SOPClassUID',
                    Type: 'String',
                    Value: '1.2.840.10008.5.1.4.1.1.2',
                  },
                  '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
                  '0008,0021': { Name: 'SeriesDate', Type: 'String', Value: '20060531' },
                  '{...}': '...',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get shared tags',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/statistics',
    describeRoute({
      deprecated: false,
      description: 'Get statistics about the given patient',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'CountInstances?': type('number').describe(
                    'Number of child instances within this patient',
                  ),
                  'CountSeries?': type('number').describe(
                    'Number of child series within this patient',
                  ),
                  'CountStudies?': type('number').describe(
                    'Number of child studies within this patient',
                  ),
                  'DicomDiskSize?': type('string').describe(
                    'Size on the disk of the DICOM instances associated with the patient, expressed in bytes',
                  ),
                  'DicomDiskSizeMB?': type('number').describe(
                    'Size on the disk of the DICOM instances associated with the patient, expressed in megabytes (MB)',
                  ),
                  'DicomUncompressedSize?': type('string').describe(
                    'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in bytes',
                  ),
                  'DicomUncompressedSizeMB?': type('number').describe(
                    'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in megabytes (MB)',
                  ),
                  'DiskSize?': type('string').describe(
                    'Size of the patient on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
                  ),
                  'DiskSizeMB?': type('number').describe(
                    'Size of the patient on the disk, expressed in megabytes (MB)',
                  ),
                  'UncompressedSize?': type('string').describe(
                    'Size of the patient after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
                  ),
                  'UncompressedSizeMB?': type('number').describe(
                    'Size of the patient after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
                  ),
                }).describe(''),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get patient statistics',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/patients/:id/studies',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the child studies of the DICOM patient whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON array containing information about the child DICOM studies',
                example: [
                  {
                    ID: 'e98b9ac7-dd31ac40-ff046cb2-f0400d30-12f81d85',
                    IsStable: true,
                    LastUpdate: '20180414T091542',
                    MainDicomTags: {
                      AccessionNumber: '0',
                      InstitutionName: 'dPJ',
                      ReferringPhysicianName: 'YzTEkpkak0p0Tk5',
                      RequestedProcedureDescription: 'CT2 tête, face, sinus',
                      StudyDate: '20060531',
                      '{...}': '...',
                    },
                    ParentPatient: '46e6332c-677825b6-202fcf7c-f787bc5f-7b07c382',
                    '{...}': '...',
                  },
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get child studies',
      tags: ['Patients'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'requestedTags?': 'string',
        'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
