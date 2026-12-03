import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const instancesHandler = new Hono()
  .get(
    '/instances',
    describeRoute({
      deprecated: false,
      description: 'List the Orthanc identifiers of all the available DICOM instances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'JSON array containing either the Orthanc identifiers, or detailed information about the reported instances (if `expand` argument is provided)',
                example: [
                  '055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
                  '62dc1ec1-9fc2dd9d-aa66eae1-0db608b1-e17f8ce8',
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List the available instances',
      tags: ['Instances'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Optional(Type.String()),
          full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          requestedTags: Type.Optional(Type.String()),
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances',
    describeRoute({
      deprecated: false,
      description: 'Upload DICOM instances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      ID: Type.Optional(
                        Type.String({ description: 'Orthanc identifier of the new instance' }),
                      ),
                      ParentPatient: Type.Optional(
                        Type.String({ description: 'Orthanc identifier of the parent patient' }),
                      ),
                      ParentSeries: Type.Optional(
                        Type.String({ description: 'Orthanc identifier of the parent series' }),
                      ),
                      ParentStudy: Type.Optional(
                        Type.String({ description: 'Orthanc identifier of the parent study' }),
                      ),
                      Path: Type.Optional(
                        Type.String({ description: 'Path to the new instance in the REST API' }),
                      ),
                      Status: Type.Optional(
                        Type.String({
                          description:
                            'Can be `Success`, `AlreadyStored`, `Failure`, or `FilteredOut` (removed by some `NewInstanceFilter`)',
                        }),
                      ),
                    },
                    {
                      description:
                        'Information about the uploaded instance, or list of information for each uploaded instance in the case of ZIP archive',
                      examples: [
                        {
                          ID: '19816330-cb02e1cf-df3a8fe8-bf510623-ccefe9f5',
                          ParentPatient: 'ef9d77db-eb3b2bef-9b31fd3e-bf42ae46-dbdb0cc3',
                          ParentSeries: '3774320f-ccda46d8-69ee8641-9e791cbf-3ecbbcc6',
                          ParentStudy: '66c8e41e-ac3a9029-0b85e42a-8195ee0a-92c2e62e',
                          Path: '/instances/19816330-cb02e1cf-df3a8fe8-bf510623-ccefe9f5',
                          Status: 'Success',
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Upload DICOM instances',
      tags: ['Instances'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the DICOM instance whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the DICOM instance',
                example: {
                  FileSize: 526744,
                  FileUuid: 'dc031d9e-ef02-4871-821f-ffe445deb7c2',
                  ID: 'd94d9a03-3003b047-a4affc69-322313b2-680530a2',
                  IndexInSeries: 155,
                  MainDicomTags: {
                    AcquisitionNumber: '4',
                    ImageOrientationPatient: '1\\0\\0\\0\\1\\0',
                    ImagePositionPatient: '-249.51171875\\-458.51171875\\314',
                    InstanceCreationDate: '20151217',
                    InstanceCreationTime: '125204.215000',
                    InstanceNumber: '155',
                    SOPInstanceUID:
                      '1.3.6.1.4.1.14519.5.2.1.2193.7172.168997935789297163075628247666',
                  },
                  ParentSeries: '52f4cb90-29d1d1a2-2ca34edd-4b8851fc-8cb269f2',
                  Type: 'Instance',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get information about some instance',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          requestedTags: Type.Optional(Type.String()),
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:id',
    describeRoute({
      deprecated: false,
      description: 'Delete the DICOM instance whose Orthanc identifier is provided in the URL',
      responses: { '200': { description: '' } },
      summary: 'Delete some instance',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/anonymize',
    describeRoute({
      deprecated: false,
      description:
        'Download an anonymized version of the DICOM instance whose Orthanc identifier is provided in the URL: https://book.orthanc-server.com/users/anonymization.html#anonymization-of-a-single-instance',
      responses: {
        '200': {
          content: {
            'application/dicom': {
              examples: {},
              schema: { description: 'The anonymized DICOM instance' },
            },
          },
          description: '',
        },
      },
      summary: 'Anonymize instance',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            DicomVersion: Type.Optional(
              Type.String({
                description:
                  'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
              }),
            ),
            Force: Type.Optional(
              Type.Boolean({
                description:
                  'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
              }),
            ),
            Keep: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
              }),
            ),
            KeepPrivateTags: Type.Optional(
              Type.Boolean({
                description: 'Keep the private tags from the DICOM instances (defaults to `false`)',
              }),
            ),
            KeepSource: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
              }),
            ),
            PrivateCreator: Type.Optional(
              Type.String({
                description: 'The private creator to be used for private tags in `Replace`',
              }),
            ),
            Remove: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
              }),
            ),
            Replace: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
                },
              ),
            ),
            Transcode: Type.Optional(
              Type.String({
                description:
                  'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
              }),
            ),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments',
    describeRoute({
      deprecated: false,
      description: 'Get the list of attachments that are associated with the given instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON array containing the names of the attachments',
                example: ['dicom', 'dicom-as-json'],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List attachments',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ full: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name',
    describeRoute({
      deprecated: false,
      description:
        'Get the list of the operations that are available for attachments associated with the given instance',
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instances/:id/attachments/:name',
    describeRoute({
      deprecated: false,
      description:
        'Attach a file to the given DICOM instance. This call will fail if trying to modify a system attachment (i.e. whose index is < 1024).',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:id/attachments/:name',
    describeRoute({
      deprecated: false,
      description:
        'Delete an attachment associated with the given DICOM instance. This call will fail if trying to delete a system attachment (i.e. whose index is < 1024).',
      responses: { '200': { description: '' } },
      summary: 'Delete attachment',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/attachments/:name/compress',
    describeRoute({
      deprecated: false,
      description: 'Change the compression scheme that is used to store an attachment.',
      responses: { '200': { description: '' } },
      summary: 'Compress attachment',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/compressed-data',
    describeRoute({
      deprecated: false,
      description:
        'Get the (binary) content of one attachment associated with the given instance. The attachment will not be decompressed if `StorageCompression` is `true`.',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/compressed-md5',
    describeRoute({
      deprecated: false,
      description:
        'Get the MD5 hash of one attachment associated with the given instance, as stored on the disk. This is different from `.../md5` iff `EnableStorage` is `true`.',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/compressed-size',
    describeRoute({
      deprecated: false,
      description:
        'Get the size of one attachment associated with the given instance, as stored on the disk. This is different from `.../size` iff `EnableStorage` is `true`.',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/data',
    describeRoute({
      deprecated: false,
      description: 'Get the (binary) content of one attachment associated with the given instance',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/info',
    describeRoute({
      deprecated: false,
      description:
        'Get all the information about the attachment associated with the given instance',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/is-compressed',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/md5',
    describeRoute({
      deprecated: false,
      description: 'Get the MD5 hash of one attachment associated with the given instance',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/size',
    describeRoute({
      deprecated: false,
      description: 'Get the size of one attachment associated with the given instance',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/attachments/:name/uncompress',
    describeRoute({
      deprecated: false,
      description: 'Change the compression scheme that is used to store an attachment.',
      responses: { '200': { description: '' } },
      summary: 'Uncompress attachment',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/attachments/:name/verify-md5',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/content',
    describeRoute({
      deprecated: false,
      description: 'Get the raw content of one DICOM tag in the hierarchy of DICOM dataset',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              examples: {},
              schema: {
                description:
                  'The raw value of the tag of intereset (binary data, whose memory layout depends on the underlying transfer syntax), or JSON array containing the list of available tags if accessing a dataset',
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get raw tag',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ '...': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/export',
    describeRoute({
      deprecated: false,
      description: 'Write the DICOM file onto the filesystem where Orthanc is running',
      responses: { '200': { description: '' } },
      summary: 'Write DICOM onto filesystem',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/file',
    describeRoute({
      deprecated: false,
      description: 'Download one DICOM instance',
      responses: {
        '200': {
          content: {
            'application/dicom': { examples: {}, schema: { description: 'The DICOM instance' } },
            'application/dicom+json': {
              examples: {},
              schema: { description: 'The DICOM instance, in DICOMweb JSON format' },
            },
            'application/dicom+xml': {
              examples: {},
              schema: { description: 'The DICOM instance, in DICOMweb XML format' },
            },
          },
          description: '',
        },
      },
      summary: 'Download DICOM',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames',
    describeRoute({
      deprecated: false,
      description: 'List the frames that are available in the DICOM instance of interest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'The list of the indices of the available frames',
                example: [0],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List available frames',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame',
    describeRoute({
      deprecated: false,
      description: 'List the available operations under URI `/instances/{id}/frames/{frame}/`',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'List of the available operations',
                example: [
                  'image-int16',
                  'image-uint16',
                  'image-uint8',
                  'matlab',
                  'numpy',
                  'preview',
                  'raw',
                  'raw.gz',
                  'rendered',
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ frame: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/image-int16',
    describeRoute({
      deprecated: false,
      description:
        "Decode one frame of interest from the given DICOM instance. Pixels of grayscale images are truncated to the [-32768,32767] range. Negative values must be interpreted according to two's complement.",
      responses: {
        '200': {
          content: {
            'image/jpeg': { examples: {}, schema: { description: 'JPEG image' } },
            'image/png': { examples: {}, schema: { description: 'PNG image' } },
            'image/x-portable-arbitrarymap': {
              examples: {},
              schema: { description: 'PAM image (Portable Arbitrary Map)' },
            },
          },
          description: '',
        },
      },
      summary: 'Decode a frame (int16)',
      tags: ['Instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frame: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          returnUnsupportedImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/image-uint16',
    describeRoute({
      deprecated: false,
      description:
        'Decode one frame of interest from the given DICOM instance. Pixels of grayscale images are truncated to the [0,65535] range.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { examples: {}, schema: { description: 'JPEG image' } },
            'image/png': { examples: {}, schema: { description: 'PNG image' } },
            'image/x-portable-arbitrarymap': {
              examples: {},
              schema: { description: 'PAM image (Portable Arbitrary Map)' },
            },
          },
          description: '',
        },
      },
      summary: 'Decode a frame (uint16)',
      tags: ['Instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frame: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          returnUnsupportedImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/image-uint8',
    describeRoute({
      deprecated: false,
      description:
        'Decode one frame of interest from the given DICOM instance. Pixels of grayscale images are truncated to the [0,255] range.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { examples: {}, schema: { description: 'JPEG image' } },
            'image/png': { examples: {}, schema: { description: 'PNG image' } },
            'image/x-portable-arbitrarymap': {
              examples: {},
              schema: { description: 'PAM image (Portable Arbitrary Map)' },
            },
          },
          description: '',
        },
      },
      summary: 'Decode a frame (uint8)',
      tags: ['Instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frame: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          returnUnsupportedImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/matlab',
    describeRoute({
      deprecated: false,
      description:
        'Decode one frame of interest from the given DICOM instance, and export this frame as a Octave/Matlab matrix to be imported with `eval()`: https://book.orthanc-server.com/faq/matlab.html',
      responses: {
        '200': {
          content: {
            'text/plain': { examples: {}, schema: { description: 'Octave/Matlab matrix' } },
          },
          description: '',
        },
      },
      summary: 'Decode frame for Matlab',
      tags: ['Instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frame: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/numpy',
    describeRoute({
      deprecated: false,
      description:
        'Decode one frame of interest from the given DICOM instance, for use with numpy in Python. The numpy array has 3 dimensions: (height, width, color channel).',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: {
                description:
                  'Numpy file: https://numpy.org/devdocs/reference/generated/numpy.lib.format.html',
              },
            },
          },
          description: '',
        },
      },
      summary: 'Decode frame for numpy',
      tags: ['Instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frame: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          compress: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          rescale: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/preview',
    describeRoute({
      deprecated: false,
      description:
        'Decode one frame of interest from the given DICOM instance. The full dynamic range of grayscale images is rescaled to the [0,255] range.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { examples: {}, schema: { description: 'JPEG image' } },
            'image/png': { examples: {}, schema: { description: 'PNG image' } },
            'image/x-portable-arbitrarymap': {
              examples: {},
              schema: { description: 'PAM image (Portable Arbitrary Map)' },
            },
          },
          description: '',
        },
      },
      summary: 'Decode a frame (preview)',
      tags: ['Instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frame: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          returnUnsupportedImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/raw',
    describeRoute({
      deprecated: false,
      description:
        'Access the raw content of one individual frame of the DICOM instance of interest, bypassing image decoding. This is notably useful to access the source files in compressed transfer syntaxes.',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { examples: {}, schema: { description: 'The raw frame' } },
          },
          description: '',
        },
      },
      summary: 'Access raw frame',
      tags: ['Instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frame: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/raw.gz',
    describeRoute({
      deprecated: false,
      description:
        'Access the raw content of one individual frame of the DICOM instance of interest, bypassing image decoding. This is notably useful to access the source files in compressed transfer syntaxes. The image is compressed using gzip',
      responses: {
        '200': {
          content: {
            'application/gzip': {
              examples: {},
              schema: { description: 'The raw frame, compressed using gzip' },
            },
          },
          description: '',
        },
      },
      summary: 'Access raw frame (compressed)',
      tags: ['Instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frame: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/rendered',
    describeRoute({
      deprecated: false,
      description:
        'Render one frame of interest from the given DICOM instance. This function takes scaling into account (`RescaleSlope` and `RescaleIntercept` tags), as well as the default windowing stored in the DICOM file (`WindowCenter` and `WindowWidth`tags), and can be used to resize the resulting image. Color images are not affected by windowing.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { examples: {}, schema: { description: 'JPEG image' } },
            'image/png': { examples: {}, schema: { description: 'PNG image' } },
            'image/x-portable-arbitrarymap': {
              examples: {},
              schema: { description: 'PAM image (Portable Arbitrary Map)' },
            },
          },
          description: '',
        },
      },
      summary: 'Render a frame',
      tags: ['Instances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          frame: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          returnUnsupportedImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          smooth: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'window-center': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'window-width': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/header',
    describeRoute({
      deprecated: false,
      description:
        'Get the DICOM tags in the meta-header of the DICOM instance. By default, the `full` format is used, which combines hexadecimal tags with human-readable description.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON object containing the DICOM tags and their associated value',
                example: {
                  '0002,0000': {
                    Name: 'FileMetaInformationGroupLength',
                    Type: 'String',
                    Value: '202',
                  },
                  '0002,0002': {
                    Name: 'MediaStorageSOPClassUID',
                    Type: 'String',
                    Value: '1.2.840.10008.5.1.4.1.1.2',
                  },
                  '0002,0003': {
                    Name: 'MediaStorageSOPInstanceUID',
                    Type: 'String',
                    Value: '1.3.12.2.1107.5.1.4.54693.30000006100507010800000005269',
                  },
                  '0002,0010': {
                    Name: 'TransferSyntaxUID',
                    Type: 'String',
                    Value: '1.2.840.10008.1.2.1',
                  },
                  '0002,0012': {
                    Name: 'ImplementationClassUID',
                    Type: 'String',
                    Value: '1.3.6.1.4.1.19291.2.1',
                  },
                  '0002,0013': {
                    Name: 'ImplementationVersionName',
                    Type: 'String',
                    Value: 'OSIRIX001',
                  },
                  '0002,0016': {
                    Name: 'SourceApplicationEntityTitle',
                    Type: 'String',
                    Value: 'OSIRIX',
                  },
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get DICOM meta-header',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          simplify: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/image-int16',
    describeRoute({
      deprecated: false,
      description:
        "Decode the first frame of the given DICOM instance. Pixels of grayscale images are truncated to the [-32768,32767] range. Negative values must be interpreted according to two's complement.",
      responses: {
        '200': {
          content: {
            'image/jpeg': { examples: {}, schema: { description: 'JPEG image' } },
            'image/png': { examples: {}, schema: { description: 'PNG image' } },
            'image/x-portable-arbitrarymap': {
              examples: {},
              schema: { description: 'PAM image (Portable Arbitrary Map)' },
            },
          },
          description: '',
        },
      },
      summary: 'Decode an image (int16)',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          returnUnsupportedImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/image-uint16',
    describeRoute({
      deprecated: false,
      description:
        'Decode the first frame of the given DICOM instance. Pixels of grayscale images are truncated to the [0,65535] range.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { examples: {}, schema: { description: 'JPEG image' } },
            'image/png': { examples: {}, schema: { description: 'PNG image' } },
            'image/x-portable-arbitrarymap': {
              examples: {},
              schema: { description: 'PAM image (Portable Arbitrary Map)' },
            },
          },
          description: '',
        },
      },
      summary: 'Decode an image (uint16)',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          returnUnsupportedImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/image-uint8',
    describeRoute({
      deprecated: false,
      description:
        'Decode the first frame of the given DICOM instance. Pixels of grayscale images are truncated to the [0,255] range.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { examples: {}, schema: { description: 'JPEG image' } },
            'image/png': { examples: {}, schema: { description: 'PNG image' } },
            'image/x-portable-arbitrarymap': {
              examples: {},
              schema: { description: 'PAM image (Portable Arbitrary Map)' },
            },
          },
          description: '',
        },
      },
      summary: 'Decode an image (uint8)',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          returnUnsupportedImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/matlab',
    describeRoute({
      deprecated: false,
      description:
        'Decode the first frame of the given DICOM instance., and export this frame as a Octave/Matlab matrix to be imported with `eval()`: https://book.orthanc-server.com/faq/matlab.html',
      responses: {
        '200': {
          content: {
            'text/plain': { examples: {}, schema: { description: 'Octave/Matlab matrix' } },
          },
          description: '',
        },
      },
      summary: 'Decode frame for Matlab',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/metadata',
    describeRoute({
      deprecated: false,
      description: 'Get the list of metadata that are associated with the given instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
                example: [
                  'IndexInSeries',
                  'ReceptionDate',
                  'RemoteAET',
                  'Origin',
                  'TransferSyntax',
                  'SopClassUid',
                  'RemoteIP',
                  'HttpUsername',
                ],
              },
            },
          },
          description: '',
        },
      },
      summary: 'List metadata',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ expand: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/metadata/:name',
    describeRoute({
      deprecated: false,
      description: 'Get the value of a metadata that is associated with the given instance',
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
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instances/:id/metadata/:name',
    describeRoute({
      deprecated: false,
      description:
        'Set the value of some metadata in the given DICOM instance. This call will fail if trying to modify a system metadata (i.e. whose index is < 1024).',
      responses: { '200': { description: '' } },
      summary: 'Set metadata',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:id/metadata/:name',
    describeRoute({
      deprecated: false,
      description:
        'Delete some metadata associated with the given DICOM instance. This call will fail if trying to delete a system metadata (i.e. whose index is < 1024).',
      responses: { '200': { description: '' } },
      summary: 'Delete metadata',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String(), name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/modify',
    describeRoute({
      deprecated: false,
      description:
        'Download a modified version of the DICOM instance whose Orthanc identifier is provided in the URL: https://book.orthanc-server.com/users/anonymization.html#modification-of-a-single-instance',
      responses: {
        '200': {
          content: {
            'application/dicom': {
              examples: {},
              schema: { description: 'The modified DICOM instance' },
            },
          },
          description: '',
        },
      },
      summary: 'Modify instance',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            Force: Type.Optional(
              Type.Boolean({
                description:
                  'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
              }),
            ),
            Keep: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
              }),
            ),
            KeepSource: Type.Optional(
              Type.Boolean({
                description:
                  'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
              }),
            ),
            PrivateCreator: Type.Optional(
              Type.String({
                description: 'The private creator to be used for private tags in `Replace`',
              }),
            ),
            Remove: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
              }),
            ),
            RemovePrivateTags: Type.Optional(
              Type.Boolean({
                description:
                  'Remove the private tags from the DICOM instances (defaults to `false`)',
              }),
            ),
            Replace: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
                },
              ),
            ),
            Transcode: Type.Optional(
              Type.String({
                description:
                  'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
              }),
            ),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/module',
    describeRoute({
      deprecated: false,
      description:
        'Get the instance module of the DICOM instance whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the DICOM instance',
                example: {
                  '0008,0005': {
                    Name: 'SpecificCharacterSet',
                    Type: 'String',
                    Value: 'ISO_IR 192',
                  },
                  '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20151217' },
                  '0008,0013': {
                    Name: 'InstanceCreationTime',
                    Type: 'String',
                    Value: '125204.215000',
                  },
                  '0008,0016': {
                    Name: 'SOPClassUID',
                    Type: 'String',
                    Value: '1.2.840.10008.5.1.4.1.1.2',
                  },
                  '0008,0018': {
                    Name: 'SOPInstanceUID',
                    Type: 'String',
                    Value: '1.3.6.1.4.1.14519.5.2.1.2193.7172.168997935789297163075628247666',
                  },
                  '0020,0013': { Name: 'InstanceNumber', Type: 'String', Value: '155' },
                  '0028,0303': {
                    Name: 'LongitudinalTemporalInformationModified',
                    Type: 'String',
                    Value: 'MODIFIED',
                  },
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get instance module',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'ignore-length': Type.Optional(Type.Array(Type.String())),
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          simplify: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/numpy',
    describeRoute({
      deprecated: false,
      description:
        'Decode the given DICOM instance, for use with numpy in Python. The numpy array has 4 dimensions: (frame, height, width, color channel).',
      responses: {
        '200': {
          content: {
            'text/plain': {
              examples: {},
              schema: {
                description:
                  'Numpy file: https://numpy.org/devdocs/reference/generated/numpy.lib.format.html',
              },
            },
          },
          description: '',
        },
      },
      summary: 'Decode instance for numpy',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          compress: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          rescale: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/patient',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the parent patient of the DICOM instance whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the parent DICOM patient',
                example: {
                  ID: '65ce8003-696b2eb6-03adeee7-6561ce8e-3e03f13a',
                  IsStable: true,
                  LastUpdate: '20200803T131236',
                  MainDicomTags: {
                    PatientBirthDate: '',
                    PatientID: 'HN_P001',
                    PatientName: 'HN_P001',
                    PatientSex: 'M',
                  },
                  Studies: ['1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b'],
                  Type: 'Patient',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get parent patient',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          requestedTags: Type.Optional(Type.String()),
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/pdf',
    describeRoute({
      deprecated: false,
      description:
        "Get the PDF file that is embedded in one DICOM instance. If the DICOM instance doesn't contain the `EncapsulatedDocument` tag or if the `MIMETypeOfEncapsulatedDocument` tag doesn't correspond to the PDF type, a `404` HTTP error is raised.",
      responses: {
        '200': {
          content: { 'application/pdf': { examples: {}, schema: { description: 'PDF file' } } },
          description: '',
        },
      },
      summary: 'Get embedded PDF',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/preview',
    describeRoute({
      deprecated: false,
      description:
        'Decode the first frame of the given DICOM instance. The full dynamic range of grayscale images is rescaled to the [0,255] range.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { examples: {}, schema: { description: 'JPEG image' } },
            'image/png': { examples: {}, schema: { description: 'PNG image' } },
            'image/x-portable-arbitrarymap': {
              examples: {},
              schema: { description: 'PAM image (Portable Arbitrary Map)' },
            },
          },
          description: '',
        },
      },
      summary: 'Decode an image (preview)',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          returnUnsupportedImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/reconstruct',
    describeRoute({
      deprecated: false,
      description:
        'Reconstruct the main DICOM tags in DB of the instance whose Orthanc identifier is provided in the URL. This is useful if child studies/series/instances have inconsistent values for higher-level tags, in order to force Orthanc to use the value from the resource of interest. Beware that this is a time-consuming operation, as all the children DICOM instances will be parsed again, and the Orthanc index will be updated accordingly.',
      responses: { '200': { description: '' } },
      summary: 'Reconstruct tags & optionally files of instance',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            ReconstructFiles: Type.Optional(
              Type.Boolean({
                description:
                  "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
              }),
            ),
          },
          { description: '' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/rendered',
    describeRoute({
      deprecated: false,
      description:
        'Render the first frame of the given DICOM instance. This function takes scaling into account (`RescaleSlope` and `RescaleIntercept` tags), as well as the default windowing stored in the DICOM file (`WindowCenter` and `WindowWidth`tags), and can be used to resize the resulting image. Color images are not affected by windowing.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { examples: {}, schema: { description: 'JPEG image' } },
            'image/png': { examples: {}, schema: { description: 'PNG image' } },
            'image/x-portable-arbitrarymap': {
              examples: {},
              schema: { description: 'PAM image (Portable Arbitrary Map)' },
            },
          },
          description: '',
        },
      },
      summary: 'Render an image',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quality: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          returnUnsupportedImage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          smooth: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'window-center': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'window-width': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/series',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the parent series of the DICOM instance whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the parent DICOM series',
                example: {
                  ExpectedNumberOfInstances: null,
                  ID: '52f4cb90-29d1d1a2-2ca34edd-4b8851fc-8cb269f2',
                  Instances: [
                    'ccc7cee2-81566098-5531d590-57b3c148-1787d177',
                    'af464afa-bf0c7970-02a3c666-337a8df8-1d955e27',
                    '42616941-88cbd2a7-f30ceecb-3f53b658-c641372c',
                    '1470f579-11b80cb9-ecf22279-041175d9-d8f3c3ef',
                    '373622cf-43a0259b-ebf55c2a-02e5ef32-1a3115f0',
                    '72b68848-9729ad79-e8762db4-50d97dd3-f3591322',
                    '73e2f25f-aa47b7ba-5d1c6e7b-91b98261-a195316e',
                    'c22831de-6ddaa06c-1f877da5-400a8f03-83668321',
                    '0c322d30-98af6f31-0bd59c19-99e07f68-317aeb3b',
                    'dd69d888-f3065dac-a47c947c-1aed47c8-fc181d11',
                    '...',
                  ],
                  IsStable: true,
                  LastUpdate: '20200803T131236',
                  MainDicomTags: {
                    BodyPartExamined: 'CHEST',
                    ImageOrientationPatient: '1\\0\\0\\0\\1\\0',
                    Manufacturer: 'SIEMENS',
                    Modality: 'CT',
                    SeriesDate: '20091022',
                    SeriesDescription: 'HEAD/NECK  2.0  B30s',
                    SeriesInstanceUID:
                      '1.3.6.1.4.1.14519.5.2.1.2193.7172.215111709746721743805035350686',
                    SeriesNumber: '4',
                    SeriesTime: '173151.203000',
                  },
                  ParentStudy: '1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b',
                  Status: 'Unknown',
                  Type: 'Series',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get parent series',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          requestedTags: Type.Optional(Type.String()),
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/simplified-tags',
    describeRoute({
      deprecated: false,
      description:
        'Get the DICOM tags in human-readable format (same as the `/instances/{id}/tags?simplify` route)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON object containing the DICOM tags and their associated value',
                example: {
                  AccessionNumber: '0',
                  AcquisitionDate: '20061005',
                  AcquisitionNumber: '3',
                  AcquisitionTime: '101812.967223',
                  BitsAllocated: '16',
                  BitsStored: '12',
                  BodyPartExamined: 'EXTREMITY',
                  Columns: '512',
                  ContentDate: '20061005',
                  ContentTime: '101812.967223',
                  '{...}': '...',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get human-readable tags',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'ignore-length': Type.Optional(Type.Array(Type.String())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/statistics',
    describeRoute({
      deprecated: false,
      description: 'Get statistics about the given instance',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      DicomDiskSize: Type.Optional(
                        Type.String({
                          description:
                            'Size on the disk of the DICOM instances associated with the instance, expressed in bytes',
                        }),
                      ),
                      DicomDiskSizeMB: Type.Optional(
                        Type.Number({
                          description:
                            'Size on the disk of the DICOM instances associated with the instance, expressed in megabytes (MB)',
                        }),
                      ),
                      DicomUncompressedSize: Type.Optional(
                        Type.String({
                          description:
                            'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in bytes',
                        }),
                      ),
                      DicomUncompressedSizeMB: Type.Optional(
                        Type.Number({
                          description:
                            'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in megabytes (MB)',
                        }),
                      ),
                      DiskSize: Type.Optional(
                        Type.String({
                          description:
                            'Size of the instance on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
                        }),
                      ),
                      DiskSizeMB: Type.Optional(
                        Type.Number({
                          description:
                            'Size of the instance on the disk, expressed in megabytes (MB)',
                        }),
                      ),
                      UncompressedSize: Type.Optional(
                        Type.String({
                          description:
                            'Size of the instance after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
                        }),
                      ),
                      UncompressedSizeMB: Type.Optional(
                        Type.Number({
                          description:
                            'Size of the instance after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
                        }),
                      ),
                    },
                    {
                      description: '',
                      examples: [
                        {
                          DicomDiskSize: '526744',
                          DicomDiskSizeMB: 0,
                          DicomUncompressedSize: '526744',
                          DicomUncompressedSizeMB: 0,
                          DiskSize: '539420',
                          DiskSizeMB: 0,
                          UncompressedSize: '539420',
                          UncompressedSizeMB: 0,
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get instance statistics',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/study',
    describeRoute({
      deprecated: false,
      description:
        'Get detailed information about the parent study of the DICOM instance whose Orthanc identifier is provided in the URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'Information about the parent DICOM study',
                example: {
                  ID: '1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b',
                  IsStable: true,
                  LastUpdate: '20200803T131236',
                  MainDicomTags: {
                    AccessionNumber: '2819497684894126',
                    ReferringPhysicianName: '',
                    StudyDate: '20091022',
                    StudyDescription: 'RT^HEAD_NECK (Adult)',
                    StudyID: '',
                    StudyInstanceUID:
                      '1.3.6.1.4.1.14519.5.2.1.2193.7172.847236098565581057121195872945',
                    StudyTime: '172721.327000',
                  },
                  ParentPatient: '65ce8003-696b2eb6-03adeee7-6561ce8e-3e03f13a',
                  PatientMainDicomTags: {
                    PatientBirthDate: '',
                    PatientID: 'HN_P001',
                    PatientName: 'HN_P001',
                    PatientSex: 'M',
                  },
                  Series: [
                    '9c7031b2-97909802-c35563e6-168bf0af-5cfbdce4',
                    '1d9c4560-6480f3d9-0a4d3654-65715f38-755ad2e0',
                    '52f4cb90-29d1d1a2-2ca34edd-4b8851fc-8cb269f2',
                  ],
                  Type: 'Study',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get parent study',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          full: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          requestedTags: Type.Optional(Type.String()),
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/tags',
    describeRoute({
      deprecated: false,
      description:
        'Get the DICOM tags in the specified format. By default, the `full` format is used, which combines hexadecimal tags with human-readable description.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'JSON object containing the DICOM tags and their associated value',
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
                  '0008,0018': {
                    Name: 'SOPInstanceUID',
                    Type: 'String',
                    Value: '1.3.12.2.1107.5.1.4.54693.30000006100507010800000005269',
                  },
                  '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20061005' },
                  '0008,0021': { Name: 'SeriesDate', Type: 'String', Value: '20061005' },
                  '0008,0022': { Name: 'AcquisitionDate', Type: 'String', Value: '20061005' },
                  '0008,0023': { Name: 'ContentDate', Type: 'String', Value: '20061005' },
                  '0008,0030': { Name: 'StudyTime', Type: 'String', Value: '101556.921000' },
                  '0008,0031': { Name: 'SeriesTime', Type: 'String', Value: '102051.046000' },
                  '{...}': '...',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Get DICOM tags',
      tags: ['Instances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'ignore-length': Type.Optional(Type.Array(Type.String())),
          short: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          simplify: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
