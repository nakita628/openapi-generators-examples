import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const getChangesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      since: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Changes: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({ description: 'The individual changes' }),
      ),
      Done: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the last reported change is the last of the full history',
        }),
      ),
      Last: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The index of the last reported change, can be used for the `since` argument in subsequent calls to this route',
        }),
      ),
    }).annotate({
      description: 'The list of changes',
      jsonSchemaExamples: [
        {
          Changes: [
            {
              ChangeType: 'NewInstance',
              Date: '20180414T091510',
              ID: '055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
              Path: '/instances/055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
              ResourceType: 'Instance',
              Seq: 1,
            },
            {
              ChangeType: 'NewSeries',
              Date: '20180414T091510',
              ID: '318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
              Path: '/series/318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
              ResourceType: 'Series',
              Seq: 2,
            },
          ],
          Done: false,
          Last: 2,
        },
      ],
    }),
  ),
})

export const deleteChangesHandler = defineHandler({})

export const getExportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      since: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'The list of exports' }),
  ),
})

export const deleteExportsHandler = defineHandler({})

export const getInstancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported instances (if `expand` argument is provided)',
      jsonSchemaExamples: [
        [
          '055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
          '62dc1ec1-9fc2dd9d-aa66eae1-0db608b1-e17f8ce8',
        ],
      ],
    }),
  ),
})

export const postInstancesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'Orthanc identifier of the new instance' }),
      ),
      ParentPatient: Schema.optionalKey(
        Schema.String.annotate({ description: 'Orthanc identifier of the parent patient' }),
      ),
      ParentSeries: Schema.optionalKey(
        Schema.String.annotate({ description: 'Orthanc identifier of the parent series' }),
      ),
      ParentStudy: Schema.optionalKey(
        Schema.String.annotate({ description: 'Orthanc identifier of the parent study' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to the new instance in the REST API' }),
      ),
      Status: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Can be `Success`, `AlreadyStored`, `Failure`, or `FilteredOut` (removed by some `NewInstanceFilter`)',
        }),
      ),
    }).annotate({
      description:
        'Information about the uploaded instance, or list of information for each uploaded instance in the case of ZIP archive',
      jsonSchemaExamples: [
        {
          ID: '19816330-cb02e1cf-df3a8fe8-bf510623-ccefe9f5',
          ParentPatient: 'ef9d77db-eb3b2bef-9b31fd3e-bf42ae46-dbdb0cc3',
          ParentSeries: '3774320f-ccda46d8-69ee8641-9e791cbf-3ecbbcc6',
          ParentStudy: '66c8e41e-ac3a9029-0b85e42a-8195ee0a-92c2e62e',
          Path: '/instances/19816330-cb02e1cf-df3a8fe8-bf510623-ccefe9f5',
          Status: 'Success',
        },
      ],
    }),
  ),
})

export const getInstancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the DICOM instance',
      jsonSchemaExamples: [
        {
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
            SOPInstanceUID: '1.3.6.1.4.1.14519.5.2.1.2193.7172.168997935789297163075628247666',
          },
          ParentSeries: '52f4cb90-29d1d1a2-2ca34edd-4b8851fc-8cb269f2',
          Type: 'Instance',
        },
      ],
    }),
  ),
})

export const deleteInstancesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postInstancesIdAnonymizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      Transcode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getInstancesIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ full: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing the names of the attachments',
      jsonSchemaExamples: [['dicom', 'dicom-as-json']],
    }),
  ),
})

export const getInstancesIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'List of the available operations',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const putInstancesIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
  ),
})

export const deleteInstancesIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postInstancesIdAttachmentsNameCompressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
})

export const getInstancesIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getInstancesIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getInstancesIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getInstancesIdAttachmentsNameDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getInstancesIdAttachmentsNameInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing the information about the attachment',
      jsonSchemaExamples: [
        {
          CompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
          CompressedSize: 526970,
          ContentType: 1,
          UncompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
          UncompressedSize: 526970,
          Uuid: 'b7c99eb7-229f-464e-8f46-6878c8e79e5c',
        },
      ],
    }),
  ),
})

export const getInstancesIdAttachmentsNameIsCompressedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getInstancesIdAttachmentsNameMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getInstancesIdAttachmentsNameSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postInstancesIdAttachmentsNameUncompressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
})

export const postInstancesIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'On success, a valid JSON object is returned' }),
  ),
})

export const getInstancesIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ '...': Schema.String })),
})

export const postInstancesIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getInstancesIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'The DICOM instance, in DICOMweb JSON format' }),
  ),
})

export const getInstancesIdFramesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'The list of the indices of the available frames',
      jsonSchemaExamples: [[0]],
    }),
  ),
})

export const getInstancesIdFramesFrameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ frame: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'List of the available operations',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const getInstancesIdFramesFrameImageInt16Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      frame: Schema.String.check(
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
      id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      returnUnsupportedImage: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const getInstancesIdFramesFrameImageUint16Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      frame: Schema.String.check(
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
      id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      returnUnsupportedImage: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const getInstancesIdFramesFrameImageUint8Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      frame: Schema.String.check(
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
      id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      returnUnsupportedImage: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const getInstancesIdFramesFrameMatlabHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      frame: Schema.String.check(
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
      id: Schema.String,
    }),
  ),
})

export const getInstancesIdFramesFrameNumpyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      frame: Schema.String.check(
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
      id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      compress: Schema.optionalKey(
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
      rescale: Schema.optionalKey(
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
})

export const getInstancesIdFramesFramePreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      frame: Schema.String.check(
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
      id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      returnUnsupportedImage: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const getInstancesIdFramesFrameRawHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      frame: Schema.String.check(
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
      id: Schema.String,
    }),
  ),
})

export const getInstancesIdFramesFrameRawGzHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      frame: Schema.String.check(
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
      id: Schema.String,
    }),
  ),
})

export const getInstancesIdFramesFrameRenderedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      frame: Schema.String.check(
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
      id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      returnUnsupportedImage: Schema.optionalKey(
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
      smooth: Schema.optionalKey(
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
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'window-center': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'window-width': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const getInstancesIdHeaderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing the DICOM tags and their associated value',
      jsonSchemaExamples: [
        {
          '0002,0000': { Name: 'FileMetaInformationGroupLength', Type: 'String', Value: '202' },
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
          '0002,0010': { Name: 'TransferSyntaxUID', Type: 'String', Value: '1.2.840.10008.1.2.1' },
          '0002,0012': {
            Name: 'ImplementationClassUID',
            Type: 'String',
            Value: '1.3.6.1.4.1.19291.2.1',
          },
          '0002,0013': { Name: 'ImplementationVersionName', Type: 'String', Value: 'OSIRIX001' },
          '0002,0016': { Name: 'SourceApplicationEntityTitle', Type: 'String', Value: 'OSIRIX' },
        },
      ],
    }),
  ),
})

export const getInstancesIdImageInt16Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      returnUnsupportedImage: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const getInstancesIdImageUint16Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      returnUnsupportedImage: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const getInstancesIdImageUint8Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      returnUnsupportedImage: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const getInstancesIdMatlabHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getInstancesIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      jsonSchemaExamples: [
        [
          'IndexInSeries',
          'ReceptionDate',
          'RemoteAET',
          'Origin',
          'TransferSyntax',
          'SopClassUid',
          'RemoteIP',
          'HttpUsername',
        ],
      ],
    }),
  ),
})

export const getInstancesIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const putInstancesIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const deleteInstancesIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postInstancesIdModifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      Transcode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getInstancesIdModuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignore-length': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the DICOM instance',
      jsonSchemaExamples: [
        {
          '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 192' },
          '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20151217' },
          '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '125204.215000' },
          '0008,0016': { Name: 'SOPClassUID', Type: 'String', Value: '1.2.840.10008.5.1.4.1.1.2' },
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
      ],
    }),
  ),
})

export const getInstancesIdNumpyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      compress: Schema.optionalKey(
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
      rescale: Schema.optionalKey(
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
})

export const getInstancesIdPatientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the parent DICOM patient',
      jsonSchemaExamples: [
        {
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
      ],
    }),
  ),
})

export const getInstancesIdPdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getInstancesIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      returnUnsupportedImage: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const postInstancesIdReconstructHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ReconstructFiles: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getInstancesIdRenderedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      returnUnsupportedImage: Schema.optionalKey(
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
      smooth: Schema.optionalKey(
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
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'window-center': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'window-width': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
})

export const getInstancesIdSeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the parent DICOM series',
      jsonSchemaExamples: [
        {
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
            SeriesInstanceUID: '1.3.6.1.4.1.14519.5.2.1.2193.7172.215111709746721743805035350686',
            SeriesNumber: '4',
            SeriesTime: '173151.203000',
          },
          ParentStudy: '1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b',
          Status: 'Unknown',
          Type: 'Series',
        },
      ],
    }),
  ),
})

export const getInstancesIdSimplifiedTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignore-length': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing the DICOM tags and their associated value',
      jsonSchemaExamples: [
        {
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
      ],
    }),
  ),
})

export const getInstancesIdStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      DicomDiskSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size on the disk of the DICOM instances associated with the instance, expressed in bytes',
        }),
      ),
      DicomDiskSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Size on the disk of the DICOM instances associated with the instance, expressed in megabytes (MB)',
        }),
      ),
      DicomUncompressedSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in bytes',
        }),
      ),
      DicomUncompressedSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in megabytes (MB)',
        }),
      ),
      DiskSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size of the instance on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      DiskSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Size of the instance on the disk, expressed in megabytes (MB)',
        }),
      ),
      UncompressedSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size of the instance after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      UncompressedSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Size of the instance after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
        }),
      ),
    }).annotate({
      description: '',
      jsonSchemaExamples: [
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
    }),
  ),
})

export const getInstancesIdStudyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the parent DICOM study',
      jsonSchemaExamples: [
        {
          ID: '1c379a23-9fd28bba-02b60e5b-850ff34e-4349f09b',
          IsStable: true,
          LastUpdate: '20200803T131236',
          MainDicomTags: {
            AccessionNumber: '2819497684894126',
            ReferringPhysicianName: '',
            StudyDate: '20091022',
            StudyDescription: 'RT^HEAD_NECK (Adult)',
            StudyID: '',
            StudyInstanceUID: '1.3.6.1.4.1.14519.5.2.1.2193.7172.847236098565581057121195872945',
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
      ],
    }),
  ),
})

export const getInstancesIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignore-length': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing the DICOM tags and their associated value',
      jsonSchemaExamples: [
        {
          '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
          '0008,0008': {
            Name: 'ImageType',
            Type: 'String',
            Value: 'ORIGINAL\\PRIMARY\\AXIAL\\CT_SOM5 SPI',
          },
          '0008,0016': { Name: 'SOPClassUID', Type: 'String', Value: '1.2.840.10008.5.1.4.1.1.2' },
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
      ],
    }),
  ),
})

export const getJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing either the jobs identifiers, or detailed information about the reported jobs (if `expand` argument is provided)',
      jsonSchemaExamples: [
        [
          '088d9652-7ca3-4dfc-ba70-8da881f13e7e',
          '1461a56a-f046-47c3-bf2c-ad891dff319a',
          '4e22e7a9-467f-4957-8ab5-4a86834e66e6',
          '...',
        ],
      ],
    }),
  ),
})

export const getJobsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object detailing the job',
      jsonSchemaExamples: [
        {
          CompletionTime: '20201227T161842.520129',
          Content: {
            ArchiveSizeMB: 22,
            Description: 'REST API',
            InstancesCount: 232,
            UncompressedSizeMB: 64,
          },
          CreationTime: '20201227T161836.428311',
          EffectiveRuntime: 6.081,
          ErrorCode: 0,
          ErrorDescription: 'Success',
          ID: '645ecb02-7c0e-4465-b767-df873222dcfb',
          Priority: 0,
          Progress: 100,
          State: 'Success',
          Timestamp: '20201228T160340.253201',
          Type: 'Media',
        },
      ],
    }),
  ),
})

export const postJobsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
  ),
})

export const postJobsIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
  ),
})

export const postJobsIdResubmitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
  ),
})

export const postJobsIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
  ),
})

export const getJobsIdKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, key: Schema.String })),
})

export const getModalitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
    }),
  ),
})

export const getModalitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'List of the available operations' }),
  ),
})

export const putModalitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
})

export const deleteModalitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getModalitiesIdConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Configuration of the modality',
      jsonSchemaExamples: [
        {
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
      ],
    }),
  ),
})

export const postModalitiesIdEchoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
})

export const postModalitiesIdFindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Associative array containing the query on the values of the DICOM tags',
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
    }),
  ),
})

export const postModalitiesIdFindInstanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Associative array containing the query on the values of the DICOM tags',
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array describing the DICOM tags of the matching instances',
    }),
  ),
})

export const postModalitiesIdFindPatientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Associative array containing the query on the values of the DICOM tags',
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array describing the DICOM tags of the matching patients',
    }),
  ),
})

export const postModalitiesIdFindSeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Associative array containing the query on the values of the DICOM tags',
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array describing the DICOM tags of the matching series',
    }),
  ),
})

export const postModalitiesIdFindStudyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Associative array containing the query on the values of the DICOM tags',
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array describing the DICOM tags of the matching studies',
    }),
  ),
})

export const postModalitiesIdFindWorklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Full: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
        }),
      ),
      Query: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Associative array containing the filter on the values of the DICOM tags',
        }),
      ),
      Short: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If set to `true`, report the DICOM tags in hexadecimal format',
        }),
      ),
    }).annotate({ description: '' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array describing the DICOM tags of the matching worklists',
    }),
  ),
})

export const postModalitiesIdMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postModalitiesIdQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
          description: 'Associative array containing the filter on the values of the DICOM tags',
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Identifier of the query, to be used with `/queries/{id}`',
        }),
      ),
      Path: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Root path to the query in the REST API' }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postModalitiesIdStorageCommitmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
})

export const postModalitiesIdStoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postModalitiesIdStoreStraightHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      SOPClassUID: Schema.optionalKey(
        Schema.String.annotate({
          description: 'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
        }),
      ),
      SOPInstanceUID: Schema.optionalKey(
        Schema.String.annotate({
          description: 'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getPatientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported patients (if `expand` argument is provided)',
      jsonSchemaExamples: [
        [
          '0946fcb6-cf12ab43-bad958c1-bf057ad5-0fc6f54c',
          'da39a3ee-5e6b4b0d-3255bfef-95601890-afd80709',
        ],
      ],
    }),
  ),
})

export const getPatientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the DICOM patient',
      jsonSchemaExamples: [
        {
          ID: '46e6332c-677825b6-202fcf7c-f787bc5f-7b07c382',
          IsStable: true,
          LastUpdate: '20180414T091542',
          MainDicomTags: { PatientID: 'SOtNwu', PatientName: 'INCISIX' },
          Studies: ['e98b9ac7-dd31ac40-ff046cb2-f0400d30-12f81d85'],
          Type: 'Patient',
        },
      ],
    }),
  ),
})

export const deletePatientsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postPatientsIdAnonymizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getPatientsIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filename: Schema.optionalKey(Schema.String),
      transcode: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postPatientsIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
      ),
    }).annotate({
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    }),
  ),
})

export const getPatientsIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ full: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing the names of the attachments',
      jsonSchemaExamples: [[]],
    }),
  ),
})

export const getPatientsIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'List of the available operations',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const putPatientsIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
  ),
})

export const deletePatientsIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postPatientsIdAttachmentsNameCompressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
})

export const getPatientsIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getPatientsIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getPatientsIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getPatientsIdAttachmentsNameDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getPatientsIdAttachmentsNameInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing the information about the attachment',
      jsonSchemaExamples: [
        {
          CompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
          CompressedSize: 526970,
          ContentType: 1,
          UncompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
          UncompressedSize: 526970,
          Uuid: 'b7c99eb7-229f-464e-8f46-6878c8e79e5c',
        },
      ],
    }),
  ),
})

export const getPatientsIdAttachmentsNameIsCompressedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getPatientsIdAttachmentsNameMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getPatientsIdAttachmentsNameSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postPatientsIdAttachmentsNameUncompressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
})

export const postPatientsIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'On success, a valid JSON object is returned' }),
  ),
})

export const getPatientsIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing information about the child DICOM instances',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const getPatientsIdInstancesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignore-length': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
      jsonSchemaExamples: [
        {
          '011ead8d-f2508edd-da315604-80b002df-e678b796': {
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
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
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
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
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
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
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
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
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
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
      ],
    }),
  ),
})

export const getPatientsIdMediaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      extended: Schema.optionalKey(Schema.String),
      filename: Schema.optionalKey(Schema.String),
      transcode: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postPatientsIdMediaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
      ),
    }).annotate({
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    }),
  ),
})

export const getPatientsIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      jsonSchemaExamples: [['LastUpdate']],
    }),
  ),
})

export const getPatientsIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const putPatientsIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const deletePatientsIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postPatientsIdModifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getPatientsIdModuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignore-length': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the DICOM patient',
      jsonSchemaExamples: [
        {
          '0010,0010': { Name: 'PatientName', Type: 'String', Value: 'INCISIX' },
          '0010,0020': { Name: 'PatientID', Type: 'String', Value: 'SOtNwu' },
        },
      ],
    }),
  ),
})

export const getPatientsIdProtectedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const putPatientsIdProtectedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postPatientsIdReconstructHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ReconstructFiles: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getPatientsIdSeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing information about the child DICOM series',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const getPatientsIdSharedTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing the values of the DICOM tags',
      jsonSchemaExamples: [
        {
          '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
          '0008,0008': {
            Name: 'ImageType',
            Type: 'String',
            Value: 'ORIGINAL\\PRIMARY\\AXIAL\\CT_SOM5 SPI',
          },
          '0008,0016': { Name: 'SOPClassUID', Type: 'String', Value: '1.2.840.10008.5.1.4.1.1.2' },
          '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20060531' },
          '0008,0021': { Name: 'SeriesDate', Type: 'String', Value: '20060531' },
          '{...}': '...',
        },
      ],
    }),
  ),
})

export const getPatientsIdStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CountInstances: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of child instances within this patient' }),
      ),
      CountSeries: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of child series within this patient' }),
      ),
      CountStudies: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of child studies within this patient' }),
      ),
      DicomDiskSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size on the disk of the DICOM instances associated with the patient, expressed in bytes',
        }),
      ),
      DicomDiskSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Size on the disk of the DICOM instances associated with the patient, expressed in megabytes (MB)',
        }),
      ),
      DicomUncompressedSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in bytes',
        }),
      ),
      DicomUncompressedSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in megabytes (MB)',
        }),
      ),
      DiskSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size of the patient on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      DiskSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Size of the patient on the disk, expressed in megabytes (MB)',
        }),
      ),
      UncompressedSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size of the patient after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      UncompressedSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Size of the patient after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
        }),
      ),
    }).annotate({
      description: '',
      jsonSchemaExamples: [
        {
          CountInstances: 166,
          CountSeries: 1,
          CountStudies: 1,
          DicomDiskSize: '87460012',
          DicomDiskSizeMB: 83,
          DicomUncompressedSize: '87460012',
          DicomUncompressedSizeMB: 83,
          DiskSize: '89640436',
          DiskSizeMB: 85,
          UncompressedSize: '89640436',
          UncompressedSizeMB: 85,
        },
      ],
    }),
  ),
})

export const getPatientsIdStudiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing information about the child DICOM studies',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const getPeersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing either the identifiers of the peers, or detailed information about the peers (if `expand` argument is provided)',
    }),
  ),
})

export const getPeersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'List of the available operations' }),
  ),
})

export const putPeersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      CertificateFile: Schema.optionalKey(
        Schema.String.annotate({ description: 'SSL certificate for the HTTPS connections' }),
      ),
      CertificateKeyFile: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Key file for the SSL certificate for the HTTPS connections',
        }),
      ),
      CertificateKeyPassword: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Key password for the SSL certificate for the HTTPS connections',
        }),
      ),
      HttpHeaders: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'HTTP headers to be used for the connections to the remote peer',
        }),
      ),
      Password: Schema.optionalKey(
        Schema.String.annotate({ description: 'Password for the credentials' }),
      ),
      URL: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
        }),
      ),
      Username: Schema.optionalKey(
        Schema.String.annotate({ description: 'Username for the credentials' }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const deletePeersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getPeersIdConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Configuration of the peer',
      jsonSchemaExamples: [
        {
          HttpHeaders: {},
          Password: null,
          Pkcs11: false,
          Url: 'http://127.0.1.1:5000/',
          Username: 'alice',
        },
      ],
    }),
  ),
})

export const postPeersIdStoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Asynchronous: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
      Compress: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to compress the DICOM instances using gzip before the actual sending',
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
          description: 'List of the Orthanc identifiers of all the DICOM resources to be sent',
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
          description: 'Transcode to the provided DICOM transfer syntax before the actual sending',
        }),
      ),
    }).annotate({ description: '' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postPeersIdStoreStraightHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Orthanc identifier of the DICOM instance in the remote Orthanc peer',
        }),
      ),
      ParentPatient: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Orthanc identifier of the parent patient in the remote Orthanc peer',
        }),
      ),
      ParentSeries: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Orthanc identifier of the parent series in the remote Orthanc peer',
        }),
      ),
      ParentStudy: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Orthanc identifier of the parent study in the remote Orthanc peer',
        }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Path to the DICOM instance in the remote Orthanc server',
        }),
      ),
      Status: Schema.optionalKey(
        Schema.String.annotate({ description: 'Status of the store operation' }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getPeersIdSystemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'System information about the peer' }),
  ),
})

export const getPluginsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing the identifiers of the installed plugins',
      jsonSchemaExamples: [
        [
          'explorer.js',
          'authorization',
          'connectivity-checks',
          'dicom-web',
          'gdcm',
          'indexer',
          'mysql-index',
          'mysql-storage',
          'neuro',
          'odbc-index',
          'odbc-storage',
          'postgresql-index',
          'postgresql-storage',
          'serve-folders',
          'stone-rtviewer',
          'stone-webviewer',
          'tcia',
          'transfers',
          'web-viewer',
          'worklists',
          'wsi',
        ],
      ],
    }),
  ),
})

export const getPluginsExplorerJsHandler = defineHandler({})

export const getPluginsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing information about the plugin',
      jsonSchemaExamples: [
        {
          Description: 'Implementation of DICOMweb (QIDO-RS, STOW-RS and WADO-RS) and WADO-URI.',
          ExtendsOrthancExplorer: true,
          ID: 'dicom-web',
          RootUri: '../dicom-web/app/client/index.html',
          Version: '1.7',
        },
      ],
    }),
  ),
})

export const getQueriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'JSON array containing the identifiers' }),
  ),
})

export const getQueriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'JSON array containing the list of operations' }),
  ),
})

export const deleteQueriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getQueriesIdAnswersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(Schema.String),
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing the indices of the answers, or detailed information about the reported answers (if `expand` argument is provided)',
    }),
  ),
})

export const getQueriesIdAnswersIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, index: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'JSON array containing the list of operations' }),
  ),
})

export const getQueriesIdAnswersIndexContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, index: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'JSON object containing the DICOM tags of the answer' }),
  ),
})

export const postQueriesIdAnswersIndexQueryInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, index: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Query: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Associative array containing the filter on the values of the DICOM tags',
        }),
      ),
      Timeout: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        }),
      ),
    }).annotate({ description: '' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Identifier of the query, to be used with `/queries/{id}`',
        }),
      ),
      Path: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Root path to the query in the REST API' }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postQueriesIdAnswersIndexQuerySeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, index: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Query: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Associative array containing the filter on the values of the DICOM tags',
        }),
      ),
      Timeout: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        }),
      ),
    }).annotate({ description: '' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Identifier of the query, to be used with `/queries/{id}`',
        }),
      ),
      Path: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Root path to the query in the REST API' }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postQueriesIdAnswersIndexQueryStudiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, index: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Query: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Associative array containing the filter on the values of the DICOM tags',
        }),
      ),
      Timeout: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
        }),
      ),
    }).annotate({ description: '' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Identifier of the query, to be used with `/queries/{id}`',
        }),
      ),
      Path: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'Root path to the query in the REST API' }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postQueriesIdAnswersIndexRetrieveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, index: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Asynchronous: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
      Full: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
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
      Simplify: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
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
            'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
        }),
      ),
      Timeout: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Timeout for the C-MOVE command, in seconds' }),
      ),
    }).annotate({ description: '' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getQueriesIdLevelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getQueriesIdModalityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getQueriesIdQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Content of the original query' }),
  ),
})

export const postQueriesIdRetrieveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Asynchronous: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
        }),
      ),
      Full: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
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
      Simplify: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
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
            'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
        }),
      ),
      Timeout: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Timeout for the C-MOVE command, in seconds' }),
      ),
    }).annotate({ description: '' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported series (if `expand` argument is provided)',
      jsonSchemaExamples: [
        [
          '318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
          '7124dba7-09803f33-98b73826-33f14632-ea842d29',
        ],
      ],
    }),
  ),
})

export const getSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the DICOM series',
      jsonSchemaExamples: [
        {
          ExpectedNumberOfInstances: null,
          ID: '37836232-d13a2350-fa1dedc5-962b31aa-010f8e52',
          Instances: ['6582b1c0-292ad5ab-ba0f088f-f7a1766f-9a29a54f'],
          IsStable: true,
          LastUpdate: '20180414T091542',
          MainDicomTags: {
            ImageOrientationPatient: '0\\1\\0\\0\\0\\-1',
            Manufacturer: 'Philips',
            Modality: 'CT',
            PerformedProcedureStepDescription: 'CT2 tête, face, sinus',
            ProtocolName: 'COU 2 mm/Neck/Sv',
            SeriesInstanceUID: '1.2.840.113704.1.111.5692.1127828999.2',
            SeriesNumber: '2276',
            StationName: 'ctrad',
          },
          ParentStudy: '49974143-ec23cb52-6b2a1c46-14d5daa0-0822ce1a',
          Status: 'Unknown',
          Type: 'Series',
        },
      ],
    }),
  ),
})

export const deleteSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postSeriesIdAnonymizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getSeriesIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filename: Schema.optionalKey(Schema.String),
      transcode: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSeriesIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
      ),
    }).annotate({
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    }),
  ),
})

export const getSeriesIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ full: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing the names of the attachments',
      jsonSchemaExamples: [[]],
    }),
  ),
})

export const getSeriesIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'List of the available operations',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const putSeriesIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
  ),
})

export const deleteSeriesIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postSeriesIdAttachmentsNameCompressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
})

export const getSeriesIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSeriesIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSeriesIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSeriesIdAttachmentsNameDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSeriesIdAttachmentsNameInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing the information about the attachment',
      jsonSchemaExamples: [
        {
          CompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
          CompressedSize: 526970,
          ContentType: 1,
          UncompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
          UncompressedSize: 526970,
          Uuid: 'b7c99eb7-229f-464e-8f46-6878c8e79e5c',
        },
      ],
    }),
  ),
})

export const getSeriesIdAttachmentsNameIsCompressedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSeriesIdAttachmentsNameMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSeriesIdAttachmentsNameSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postSeriesIdAttachmentsNameUncompressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
})

export const postSeriesIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'On success, a valid JSON object is returned' }),
  ),
})

export const getSeriesIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing information about the child DICOM instances',
      jsonSchemaExamples: [
        [
          {
            FileSize: 368852,
            FileUuid: '9016272a-ee8c-41b2-afc6-dcfe06dd3be8',
            ID: '6582b1c0-292ad5ab-ba0f088f-f7a1766f-9a29a54f',
            IndexInSeries: 1,
            MainDicomTags: {
              ImagePositionPatient: '0\\-159\\-425.915649',
              InstanceCreationDate: '20050927',
              InstanceCreationTime: '155030.000000',
              InstanceNumber: '1',
              SOPInstanceUID: '1.2.840.113704.7.1.1.6632.1127829031.2',
            },
            '{...}': '...',
          },
        ],
      ],
    }),
  ),
})

export const getSeriesIdInstancesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignore-length': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
      jsonSchemaExamples: [
        {
          '6582b1c0-292ad5ab-ba0f088f-f7a1766f-9a29a54f': {
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
            '0008,0008': {
              Name: 'ImageType',
              Type: 'String',
              Value: 'ORIGINAL\\PRIMARY\\LOCALIZER\\ES',
            },
            '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20050927' },
            '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '155030.000000' },
            '0008,0016': {
              Name: 'SOPClassUID',
              Type: 'String',
              Value: '1.2.840.10008.5.1.4.1.1.2',
            },
            '{...}': '...',
          },
        },
      ],
    }),
  ),
})

export const getSeriesIdMediaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      extended: Schema.optionalKey(Schema.String),
      filename: Schema.optionalKey(Schema.String),
      transcode: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSeriesIdMediaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
      ),
    }).annotate({
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    }),
  ),
})

export const getSeriesIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      jsonSchemaExamples: [['LastUpdate']],
    }),
  ),
})

export const getSeriesIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const putSeriesIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const deleteSeriesIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postSeriesIdModifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getSeriesIdModuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignore-length': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the DICOM series',
      jsonSchemaExamples: [
        {
          '0008,0060': { Name: 'Modality', Type: 'String', Value: 'CT' },
          '0008,1111': {
            Name: 'ReferencedPerformedProcedureStepSequence',
            Type: 'Sequence',
            Value: [
              {
                '0008,1150': {
                  Name: 'ReferencedSOPClassUID',
                  Type: 'String',
                  Value: '1.2.840.10008.3.1.2.3.3',
                },
                '0008,1155': {
                  Name: 'ReferencedSOPInstanceUID',
                  Type: 'String',
                  Value: '1.2.840.113704.1.111.4496.1127828841.54',
                },
              },
            ],
          },
          '0018,1030': { Name: 'ProtocolName', Type: 'String', Value: 'COU 2 mm/Neck/Sv' },
          '0018,5100': { Name: 'PatientPosition', Type: 'String', Value: 'HFS' },
          '0020,000e': {
            Name: 'SeriesInstanceUID',
            Type: 'String',
            Value: '1.2.840.113704.1.111.5692.1127828999.2',
          },
          '0020,0011': { Name: 'SeriesNumber', Type: 'String', Value: '2276' },
          '0040,0253': { Name: 'PerformedProcedureStepID', Type: 'String', Value: 'A10011234815' },
          '0040,0254': {
            Name: 'PerformedProcedureStepDescription',
            Type: 'String',
            Value: 'CT2 tête, face, sinus',
          },
          '0040,0260': {
            Name: 'PerformedProtocolCodeSequence',
            Type: 'Sequence',
            Value: [
              {
                '0008,0100': { Name: 'CodeValue', Type: 'String', Value: 'CTTETE' },
                '0008,0102': { Name: 'CodingSchemeDesignator', Type: 'String', Value: 'XPLORE' },
                '0008,0104': {
                  Name: 'CodeMeaning',
                  Type: 'String',
                  Value: 'CT2 tête, face, sinus',
                },
              },
            ],
          },
          '0040,0275': {
            Name: 'RequestAttributesSequence',
            Type: 'Sequence',
            Value: [
              {
                '0040,0007': {
                  Name: 'ScheduledProcedureStepDescription',
                  Type: 'String',
                  Value: 'CT2 tête, face, sinus',
                },
                '0040,0008': {
                  Name: 'ScheduledProtocolCodeSequence',
                  Type: 'Sequence',
                  Value: [
                    {
                      '0008,0100': { Name: 'CodeValue', Type: 'String', Value: 'CTTETE' },
                      '0008,0102': {
                        Name: 'CodingSchemeDesignator',
                        Type: 'String',
                        Value: 'XPLORE',
                      },
                      '0008,0104': {
                        Name: 'CodeMeaning',
                        Type: 'String',
                        Value: 'CT2 TÊTE, FACE, SINUS',
                      },
                    },
                  ],
                },
                '0040,0009': {
                  Name: 'ScheduledProcedureStepID',
                  Type: 'String',
                  Value: 'A10011234815',
                },
                '0040,1001': {
                  Name: 'RequestedProcedureID',
                  Type: 'String',
                  Value: 'A10011234814',
                },
              },
            ],
          },
        },
      ],
    }),
  ),
})

export const getSeriesIdNumpyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      compress: Schema.optionalKey(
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
      rescale: Schema.optionalKey(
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
})

export const getSeriesIdOrderedSlicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Dicom: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Ordered list of paths to DICOM instances',
        }),
      ),
      Slices: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Ordered list of paths to frames. It is recommended to use this field, as it is also valid in the case of multiframe images.',
        }),
      ),
      SlicesShort: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description: 'Same information as the `Slices` field, but in a compact form',
        }),
      ),
      Type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Can be `Volume` (for 3D volumes) or `Sequence` (notably for cine images)',
        }),
      ),
    }).annotate({
      description: '',
      jsonSchemaExamples: [
        {
          Dicom: [
            '/instances/fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531/file',
            '/instances/f5701efb-98170697-404d15f6-59baf69e-4e8ddfae/file',
            '/instances/3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed/file',
            '/instances/6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30/file',
            '/instances/99264275-213c3190-73251bdc-97ccfdb4-1f9656d9/file',
            '/instances/40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c/file',
            '/instances/08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e/file',
            '/instances/6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc/file',
            '/instances/3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8/file',
            '/instances/9058e01a-31a7d982-1691e575-a8607d94-29a9aaca/file',
            '...',
          ],
          Slices: [
            '/instances/fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531/frames/0',
            '/instances/f5701efb-98170697-404d15f6-59baf69e-4e8ddfae/frames/0',
            '/instances/3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed/frames/0',
            '/instances/6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30/frames/0',
            '/instances/99264275-213c3190-73251bdc-97ccfdb4-1f9656d9/frames/0',
            '/instances/40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c/frames/0',
            '/instances/08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e/frames/0',
            '/instances/6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc/frames/0',
            '/instances/3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8/frames/0',
            '/instances/9058e01a-31a7d982-1691e575-a8607d94-29a9aaca/frames/0',
            '...',
          ],
          SlicesShort: [
            ['fa1fc64f-e7a051a7-c1233b31-e19bca08-54629531', 0, 1],
            ['f5701efb-98170697-404d15f6-59baf69e-4e8ddfae', 0, 1],
            ['3b2a215c-2560d4b0-e3730c07-87d3fa7d-3fef44ed', 0, 1],
            ['6059d07c-02ae8c74-9436dc7c-007b4d5d-4c770a30', 0, 1],
            ['99264275-213c3190-73251bdc-97ccfdb4-1f9656d9', 0, 1],
            ['40df6ac1-5ec86316-035ff3c1-07e5c8a8-f6cbd37c', 0, 1],
            ['08ff3a1a-c8fb57d9-4e24d9cb-2ed22b80-0ff7461e', 0, 1],
            ['6fe353dd-544ce7af-58ce22dd-ab67370c-873330fc', 0, 1],
            ['3ad70bbe-bc51faff-860461d2-44745ccf-0ebbbbc8', 0, 1],
            ['9058e01a-31a7d982-1691e575-a8607d94-29a9aaca', 0, 1],
            '...',
          ],
          Type: 'Volume',
        },
      ],
    }),
  ),
})

export const getSeriesIdPatientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the parent DICOM patient',
      jsonSchemaExamples: [
        {
          ID: '2f74083e-9b042648-10edac14-b26950f8-f82ec3a0',
          IsStable: true,
          LastUpdate: '20180414T091601',
          MainDicomTags: {
            PatientBirthDate: '19910101',
            PatientID: 'Vafk,T,6',
            PatientName: 'PHENIX',
            PatientSex: '',
          },
          Studies: ['49974143-ec23cb52-6b2a1c46-14d5daa0-0822ce1a'],
          Type: 'Patient',
        },
      ],
    }),
  ),
})

export const postSeriesIdReconstructHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ReconstructFiles: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getSeriesIdSharedTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing the values of the DICOM tags',
      jsonSchemaExamples: [
        {
          '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
          '0008,0008': {
            Name: 'ImageType',
            Type: 'String',
            Value: 'ORIGINAL\\PRIMARY\\LOCALIZER\\ES',
          },
          '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20050927' },
          '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '155030.000000' },
          '0008,0016': { Name: 'SOPClassUID', Type: 'String', Value: '1.2.840.10008.5.1.4.1.1.2' },
          '{...}': '...',
        },
      ],
    }),
  ),
})

export const getSeriesIdStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CountInstances: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of child instances within this series' }),
      ),
      DicomDiskSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size on the disk of the DICOM instances associated with the series, expressed in bytes',
        }),
      ),
      DicomDiskSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Size on the disk of the DICOM instances associated with the series, expressed in megabytes (MB)',
        }),
      ),
      DicomUncompressedSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in bytes',
        }),
      ),
      DicomUncompressedSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in megabytes (MB)',
        }),
      ),
      DiskSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size of the series on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      DiskSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Size of the series on the disk, expressed in megabytes (MB)',
        }),
      ),
      UncompressedSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Size of the series after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
        }),
      ),
      UncompressedSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Size of the series after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
        }),
      ),
    }).annotate({
      description: '',
      jsonSchemaExamples: [
        {
          CountInstances: 1,
          DicomDiskSize: '368852',
          DicomDiskSizeMB: 0,
          DicomUncompressedSize: '368852',
          DicomUncompressedSizeMB: 0,
          DiskSize: '381000',
          DiskSizeMB: 0,
          UncompressedSize: '381000',
          UncompressedSizeMB: 0,
        },
      ],
    }),
  ),
})

export const getSeriesIdStudyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the parent DICOM study',
      jsonSchemaExamples: [
        {
          ID: '49974143-ec23cb52-6b2a1c46-14d5daa0-0822ce1a',
          IsStable: true,
          LastUpdate: '20180414T091601',
          MainDicomTags: {
            AccessionNumber: 'A10011234814',
            InstitutionName: 'HUG',
            ReferringPhysicianName: 'CHIR-PED^CHIR-PE',
            RequestedProcedureDescription: 'CT2 TÊTE, FACE, SINUS',
            RequestingPhysician: 'KOHLER^Romain',
            StudyDate: '20050927',
            StudyDescription: 'CT2 tête, face, sinus',
            StudyID: '1361',
            StudyInstanceUID: '2.16.840.1.113669.632.20.1211.10000098591',
            StudyTime: '154952.000000',
          },
          ParentPatient: '2f74083e-9b042648-10edac14-b26950f8-f82ec3a0',
          PatientMainDicomTags: {
            PatientBirthDate: '19910101',
            PatientID: 'Vafk,T,6',
            PatientName: 'PHENIX',
            PatientSex: '',
          },
          Series: [
            '37836232-d13a2350-fa1dedc5-962b31aa-010f8e52',
            '7696013f-4c89c563-2b071693-5d1f97f6-f8ab232d',
            '17cc7e52-4f1a3e4d-9182f727-56e9cc71-c037892f',
          ],
          Type: 'Study',
        },
      ],
    }),
  ),
})

export const getStatisticsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CountInstances: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of DICOM instances stored in Orthanc' }),
      ),
      CountPatients: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of patients stored in Orthanc' }),
      ),
      CountSeries: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of DICOM series stored in Orthanc' }),
      ),
      CountStudies: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of DICOM studies stored in Orthanc' }),
      ),
      TotalDiskSize: Schema.optionalKey(
        Schema.String.annotate({ description: 'Size of the storage area (in bytes)' }),
      ),
      TotalDiskSizeMB: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Size of the storage area (in megabytes)' }),
      ),
      TotalUncompressedSize: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Total size of all the files once uncompressed (in bytes). This corresponds to `TotalDiskSize` if no compression is enabled, cf. `StorageCompression` configuration option',
        }),
      ),
      TotalUncompressedSizeMB: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Total size of all the files once uncompressed (in megabytes)',
        }),
      ),
    }).annotate({
      description: '',
      jsonSchemaExamples: [
        {
          CountInstances: 2552,
          CountPatients: 8,
          CountSeries: 26,
          CountStudies: 8,
          TotalDiskSize: '1068132148',
          TotalDiskSizeMB: 1018,
          TotalUncompressedSize: '1068132148',
          TotalUncompressedSizeMB: 1018,
        },
      ],
    }),
  ),
})

export const getStorageCommitmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      Failures: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description:
            'List of failures that have been encountered during the storage commitment request',
        }),
      ),
      RemoteAET: Schema.optionalKey(
        Schema.String.annotate({ description: 'AET of the remote DICOM modality' }),
      ),
      Status: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
        }),
      ),
      Success: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description:
            'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postStorageCommitmentIdRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getStudiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported studies (if `expand` argument is provided)',
      jsonSchemaExamples: [
        [
          '6c65289b-db2fcb71-7eaf73f4-8e12470c-a4d6d7cf',
          '6b9e19d9-62094390-5f9ddb01-4a191ae7-9766b715',
        ],
      ],
    }),
  ),
})

export const getStudiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the DICOM study',
      jsonSchemaExamples: [
        {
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
      ],
    }),
  ),
})

export const deleteStudiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postStudiesIdAnonymizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getStudiesIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filename: Schema.optionalKey(Schema.String),
      transcode: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postStudiesIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
      ),
    }).annotate({
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    }),
  ),
})

export const getStudiesIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ full: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing the names of the attachments',
      jsonSchemaExamples: [[]],
    }),
  ),
})

export const getStudiesIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'List of the available operations',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const putStudiesIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'Empty JSON object in the case of a success' }),
  ),
})

export const deleteStudiesIdAttachmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postStudiesIdAttachmentsNameCompressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
})

export const getStudiesIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getStudiesIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getStudiesIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getStudiesIdAttachmentsNameDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getStudiesIdAttachmentsNameInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing the information about the attachment',
      jsonSchemaExamples: [
        {
          CompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
          CompressedSize: 526970,
          ContentType: 1,
          UncompressedMD5: '26f3fad6ca0c355f02d57c7fa6770248',
          UncompressedSize: 526970,
          Uuid: 'b7c99eb7-229f-464e-8f46-6878c8e79e5c',
        },
      ],
    }),
  ),
})

export const getStudiesIdAttachmentsNameIsCompressedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getStudiesIdAttachmentsNameMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const getStudiesIdAttachmentsNameSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postStudiesIdAttachmentsNameUncompressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
})

export const postStudiesIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'On success, a valid JSON object is returned' }),
  ),
})

export const getStudiesIdInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing information about the child DICOM instances',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const getStudiesIdInstancesTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignore-length': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
      jsonSchemaExamples: [
        {
          '00330d0f-911e5e8d-1e305bae-e5c53b73-d2a49298': {
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
            '0008,0008': {
              Name: 'ImageType',
              Type: 'String',
              Value: 'ORIGINAL\\PRIMARY\\M_SE\\M\\SE',
            },
            '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20061201' },
            '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '145331.000000' },
            '0008,0014': {
              Name: 'InstanceCreatorUID',
              Type: 'String',
              Value: '1.3.46.670589.11.8743.5',
            },
            '{...}': '...',
          },
          '00402ce7-ac05c687-4d0839bc-cecd4fad-3d1b7eed': {
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
            '0008,0008': {
              Name: 'ImageType',
              Type: 'String',
              Value: 'ORIGINAL\\PRIMARY\\M_FFE\\M\\FFE',
            },
            '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20061201' },
            '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '145326.000000' },
            '0008,0014': {
              Name: 'InstanceCreatorUID',
              Type: 'String',
              Value: '1.3.46.670589.11.8743.5',
            },
            '{...}': '...',
          },
          '00ffd506-6460663a-cda9bddc-a0090c47-145ba829': {
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
            '0008,0008': {
              Name: 'ImageType',
              Type: 'String',
              Value: 'ORIGINAL\\PRIMARY\\M_FFE\\M\\FFE',
            },
            '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20061201' },
            '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '145346.000000' },
            '0008,0014': {
              Name: 'InstanceCreatorUID',
              Type: 'String',
              Value: '1.3.46.670589.11.8743.5',
            },
            '{...}': '...',
          },
          '01a6ffdc-335f82a7-c79360c2-2e6bbc35-d24ca33d': {
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
            '0008,0008': {
              Name: 'ImageType',
              Type: 'String',
              Value: 'ORIGINAL\\PRIMARY\\M_SE\\M\\SE',
            },
            '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20061201' },
            '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '145313.000000' },
            '0008,0014': {
              Name: 'InstanceCreatorUID',
              Type: 'String',
              Value: '1.3.46.670589.11.8743.5',
            },
            '{...}': '...',
          },
          '0577c66f-25d7cc30-bb763c60-53bb7ba0-72c8b018': {
            '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
            '0008,0008': {
              Name: 'ImageType',
              Type: 'String',
              Value: 'ORIGINAL\\PRIMARY\\M_FFE\\M\\FFE',
            },
            '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20061201' },
            '0008,0013': { Name: 'InstanceCreationTime', Type: 'String', Value: '145346.000000' },
            '0008,0014': {
              Name: 'InstanceCreatorUID',
              Type: 'String',
              Value: '1.3.46.670589.11.8743.5',
            },
            '{...}': '...',
          },
          '{...}': '...',
        },
      ],
    }),
  ),
})

export const getStudiesIdMediaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      extended: Schema.optionalKey(Schema.String),
      filename: Schema.optionalKey(Schema.String),
      transcode: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postStudiesIdMediaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
      ),
    }).annotate({
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    }),
  ),
})

export const postStudiesIdMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getStudiesIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      jsonSchemaExamples: [['LastUpdate']],
    }),
  ),
})

export const getStudiesIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const putStudiesIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const deleteStudiesIdMetadataNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-match': Schema.optionalKey(Schema.String) }),
  ),
})

export const postStudiesIdModifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getStudiesIdModuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignore-length': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the DICOM study',
      jsonSchemaExamples: [
        {
          '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20061201' },
          '0008,0030': { Name: 'StudyTime', Type: 'String', Value: '141645.000000' },
          '0008,0050': { Name: 'AccessionNumber', Type: 'String', Value: '0' },
          '0008,0090': { Name: 'ReferringPhysicianName', Type: 'String', Value: 'dAEvNTxZJO0E' },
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
                '0008,0102': { Name: 'CodingSchemeDesignator', Type: 'String', Value: 'XPLORE' },
                '0008,0104': {
                  Name: 'CodeMeaning',
                  Type: 'String',
                  Value: 'IRM cérébrale, neuro-crâne',
                },
                '0008,010b': { Name: 'ContextGroupExtensionFlag', Type: 'String', Value: 'N' },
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
      ],
    }),
  ),
})

export const getStudiesIdModulePatientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ignore-length': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the DICOM study',
      jsonSchemaExamples: [
        {
          '0010,0010': { Name: 'PatientName', Type: 'String', Value: 'BRAINIX' },
          '0010,0020': { Name: 'PatientID', Type: 'String', Value: '5Yp0E' },
          '0010,0030': { Name: 'PatientBirthDate', Type: 'String', Value: '19490301' },
          '0010,0040': { Name: 'PatientSex', Type: 'String', Value: '0000' },
        },
      ],
    }),
  ),
})

export const getStudiesIdPatientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Information about the parent DICOM patient',
      jsonSchemaExamples: [
        {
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
      ],
    }),
  ),
})

export const postStudiesIdReconstructHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ReconstructFiles: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getStudiesIdSeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing information about the child DICOM series',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const getStudiesIdSharedTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON object containing the values of the DICOM tags',
      jsonSchemaExamples: [
        {
          '0008,0005': { Name: 'SpecificCharacterSet', Type: 'String', Value: 'ISO_IR 100' },
          '0008,0012': { Name: 'InstanceCreationDate', Type: 'String', Value: '20061201' },
          '0008,0014': {
            Name: 'InstanceCreatorUID',
            Type: 'String',
            Value: '1.3.46.670589.11.8743.5',
          },
          '0008,0016': { Name: 'SOPClassUID', Type: 'String', Value: '1.2.840.10008.5.1.4.1.1.4' },
          '0008,0020': { Name: 'StudyDate', Type: 'String', Value: '20061201' },
          '{...}': '...',
        },
      ],
    }),
  ),
})

export const postStudiesIdSplitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const getStudiesIdStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      CountInstances: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of child instances within this study' }),
      ),
      CountSeries: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of child series within this study' }),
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
})

export const getSystemHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ApiVersion: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Version of the REST API' }),
      ),
      CheckRevisions: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether Orthanc handle revisions of metadata and attachments to deal with multiple writers (new in Orthanc 1.9.2)',
        }),
      ),
      DatabaseBackendPlugin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Information about the installed database index plugin (`null` if no such plugin is installed)',
        }),
      ),
      DatabaseServerIdentifier: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'ID of the server in the database (when running multiple Orthanc on the same DB)',
        }),
      ),
      DatabaseVersion: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Version of the database: https://book.orthanc-server.com/developers/db-versioning.html',
        }),
      ),
      DicomAet: Schema.optionalKey(
        Schema.String.annotate({ description: 'The DICOM AET of Orthanc' }),
      ),
      DicomPort: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The port to the DICOM server of Orthanc' }),
      ),
      HttpPort: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The port to the HTTP server of Orthanc' }),
      ),
      IngestTranscoding: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Whether instances are transcoded when ingested into Orthanc (`` if no transcoding is performed) (new in Orthanc 1.11.0)',
        }),
      ),
      IsHttpServerSecure: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the REST API is properly secured (assuming no reverse proxy is in use): https://book.orthanc-server.com/faq/security.html#securing-the-http-server',
        }),
      ),
      MainDicomTags: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The list of MainDicomTags saved in DB for each resource level (new in Orthanc 1.11.0)',
        }),
      ),
      MaximumStorageMode: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The configured MaximumStorageMode (new in Orthanc 1.11.3)',
        }),
      ),
      MaximumStorageSize: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The configured MaximumStorageSize in MB (new in Orthanc 1.11.3)',
        }),
      ),
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the Orthanc server, cf. the `Name` configuration option',
        }),
      ),
      OverwriteInstances: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether instances are overwritten when re-ingested (new in Orthanc 1.11.0)',
        }),
      ),
      PluginsEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether Orthanc was built with support for plugins',
        }),
      ),
      StorageAreaPlugin: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Information about the installed storage area plugin (`null` if no such plugin is installed)',
        }),
      ),
      StorageCompression: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether storage compression is enabled (new in Orthanc 1.11.0)',
        }),
      ),
      Version: Schema.optionalKey(Schema.String.annotate({ description: 'Version of Orthanc' })),
    }).annotate({
      description: '',
      jsonSchemaExamples: [
        {
          ApiVersion: 16,
          CheckRevisions: false,
          DatabaseBackendPlugin: null,
          DatabaseVersion: 6,
          DicomAet: 'ORTHANC',
          DicomPort: 4242,
          HttpPort: 8042,
          IsHttpServerSecure: false,
          Name: 'Orthanc Demo',
          PluginsEnabled: true,
          StorageAreaPlugin: null,
          Version: '1.10.1',
        },
      ],
    }),
  ),
})

export const getToolsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'List of the available operations',
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const getToolsAcceptedTransferSyntaxesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({ description: 'JSON array containing the transfer syntax UIDs' }),
  ),
})

export const putToolsAcceptedTransferSyntaxesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing a list of transfer syntax UIDs to be accepted. Wildcards `?` and `*` are accepted.',
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'JSON array containing the now-accepted transfer syntax UIDs',
    }),
  ),
})

export const postToolsBulkAnonymizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({
      description: 'The list of all the resources that have been created by this anonymization',
    }),
  ),
})

export const postToolsBulkContentHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
})

export const postToolsBulkDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Resources: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postToolsBulkModifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'In asynchronous mode, identifier of the job' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({
          description: 'In asynchronous mode, path to access the job in the REST API',
        }),
      ),
    }).annotate({
      description: 'The list of all the resources that have been altered by this modification',
    }),
  ),
})

export const postToolsCreateArchiveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
      ),
    }).annotate({
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    }),
  ),
})

export const postToolsCreateDicomHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
          description: 'Associative array containing the tags of the new instance to be created',
        }),
      ),
    }).annotate({ description: '' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(
        Schema.String.annotate({ description: 'Orthanc identifier of the newly created instance' }),
      ),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to access the instance in the REST API' }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postToolsCreateMediaHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
      ),
    }).annotate({
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    }),
  ),
})

export const postToolsCreateMediaExtendedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String.annotate({ description: 'Identifier of the job' })),
      Path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Path to access the job in the REST API' }),
      ),
    }).annotate({
      description:
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    }),
  ),
})

export const getToolsDefaultEncodingHandler = defineHandler({})

export const putToolsDefaultEncodingHandler = defineHandler({})

export const getToolsDicomConformanceHandler = defineHandler({})

export const postToolsDicomEchoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
})

export const postToolsExecuteScriptHandler = defineHandler({})

export const postToolsFindHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
          description: 'Associative array containing the filter on the values of the DICOM tags',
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
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported resources (if `Expand` argument is `true`)',
    }),
  ),
})

export const getToolsGenerateUidHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ level: Schema.String })),
})

export const postToolsInvalidateTagsHandler = defineHandler({})

export const getToolsLogLevelHandler = defineHandler({})

export const putToolsLogLevelHandler = defineHandler({})

export const getToolsLogLevelDicomHandler = defineHandler({})

export const putToolsLogLevelDicomHandler = defineHandler({})

export const getToolsLogLevelGenericHandler = defineHandler({})

export const putToolsLogLevelGenericHandler = defineHandler({})

export const getToolsLogLevelHttpHandler = defineHandler({})

export const putToolsLogLevelHttpHandler = defineHandler({})

export const getToolsLogLevelJobsHandler = defineHandler({})

export const putToolsLogLevelJobsHandler = defineHandler({})

export const getToolsLogLevelLuaHandler = defineHandler({})

export const putToolsLogLevelLuaHandler = defineHandler({})

export const getToolsLogLevelPluginsHandler = defineHandler({})

export const putToolsLogLevelPluginsHandler = defineHandler({})

export const getToolsLogLevelSqliteHandler = defineHandler({})

export const putToolsLogLevelSqliteHandler = defineHandler({})

export const postToolsLookupHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description:
        'JSON array containing a list of matching Orthanc resources, each item in the list corresponding to a JSON object with the fields `Type`, `ID` and `Path` identifying one DICOM resource that is stored by Orthanc',
    }),
  ),
})

export const getToolsMetricsHandler = defineHandler({})

export const putToolsMetricsHandler = defineHandler({})

export const getToolsMetricsPrometheusHandler = defineHandler({})

export const getToolsNowHandler = defineHandler({})

export const getToolsNowLocalHandler = defineHandler({})

export const postToolsReconstructHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ReconstructFiles: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postToolsResetHandler = defineHandler({})

export const postToolsShutdownHandler = defineHandler({})

export const getToolsUnknownSopClassAcceptedHandler = defineHandler({})

export const putToolsUnknownSopClassAcceptedHandler = defineHandler({})
