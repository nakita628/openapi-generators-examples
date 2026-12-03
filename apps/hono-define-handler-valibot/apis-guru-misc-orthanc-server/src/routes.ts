import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getChangesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        Changes: v.pipe(v.array(v.object({})), v.description('The individual changes')),
        Done: v.pipe(
          v.boolean(),
          v.description('Whether the last reported change is the last of the full history'),
        ),
        Last: v.pipe(
          v.number(),
          v.description(
            'The index of the last reported change, can be used for the `since` argument in subsequent calls to this route',
          ),
        ),
      }),
    ),
    v.description('The list of changes'),
    v.metadata({
      examples: [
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
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.pipe(v.any(), v.description('The list of exports')),
})

export const deleteExportsHandler = defineHandler({})

export const getInstancesHandler = defineHandler({
  query: v.partial(
    v.object({
      expand: v.string(),
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported instances (if `expand` argument is provided)',
    ),
    v.metadata({
      examples: [
        [
          '055bfbaf-2aae936c-82ed5a9a-9267f8b7-416a4000',
          '62dc1ec1-9fc2dd9d-aa66eae1-0db608b1-e17f8ce8',
        ],
      ],
    }),
  ),
})

export const postInstancesHandler = defineHandler({
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Orthanc identifier of the new instance')),
        ParentPatient: v.pipe(
          v.string(),
          v.description('Orthanc identifier of the parent patient'),
        ),
        ParentSeries: v.pipe(v.string(), v.description('Orthanc identifier of the parent series')),
        ParentStudy: v.pipe(v.string(), v.description('Orthanc identifier of the parent study')),
        Path: v.pipe(v.string(), v.description('Path to the new instance in the REST API')),
        Status: v.pipe(
          v.string(),
          v.description(
            'Can be `Success`, `AlreadyStored`, `Failure`, or `FilteredOut` (removed by some `NewInstanceFilter`)',
          ),
        ),
      }),
    ),
    v.description(
      'Information about the uploaded instance, or list of information for each uploaded instance in the case of ZIP archive',
    ),
    v.metadata({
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
    }),
  ),
})

export const getInstancesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the DICOM instance'),
    v.metadata({
      examples: [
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

export const deleteInstancesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postInstancesIdAnonymizeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        DicomVersion: v.pipe(
          v.string(),
          v.description(
            'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
          ),
        ),
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
        Keep: v.pipe(
          v.array(v.string()),
          v.description(
            'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        KeepPrivateTags: v.pipe(
          v.boolean(),
          v.description('Keep the private tags from the DICOM instances (defaults to `false`)'),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
          ),
        ),
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getInstancesIdAttachmentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ full: v.string() })),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing the names of the attachments'),
    v.metadata({ examples: [['dicom', 'dicom-as-json']] }),
  ),
})

export const getInstancesIdAttachmentsNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(
    v.any(),
    v.description('List of the available operations'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
  response: v.pipe(v.any(), v.description('Empty JSON object in the case of a success')),
})

export const deleteInstancesIdAttachmentsNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const postInstancesIdAttachmentsNameCompressHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
})

export const getInstancesIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getInstancesIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getInstancesIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getInstancesIdAttachmentsNameDataHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getInstancesIdAttachmentsNameInfoHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing the information about the attachment'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getInstancesIdAttachmentsNameMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getInstancesIdAttachmentsNameSizeHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const postInstancesIdAttachmentsNameUncompressHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
})

export const postInstancesIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  response: v.pipe(v.any(), v.description('On success, a valid JSON object is returned')),
})

export const getInstancesIdContentHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ '...': v.string() }),
})

export const postInstancesIdExportHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getInstancesIdFileHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ accept: v.string() })),
  response: v.pipe(v.any(), v.description('The DICOM instance, in DICOMweb JSON format')),
})

export const getInstancesIdFramesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.any(),
    v.description('The list of the indices of the available frames'),
    v.metadata({ examples: [[0]] }),
  ),
})

export const getInstancesIdFramesFrameHandler = defineHandler({
  param: v.object({ frame: v.string(), id: v.string() }),
  response: v.pipe(
    v.any(),
    v.description('List of the available operations'),
    v.metadata({
      examples: [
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
  param: v.object({
    frame: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    id: v.string(),
  }),
  query: v.partial(
    v.object({
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      returnUnsupportedImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
})

export const getInstancesIdFramesFrameImageUint16Handler = defineHandler({
  param: v.object({
    frame: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    id: v.string(),
  }),
  query: v.partial(
    v.object({
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      returnUnsupportedImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
})

export const getInstancesIdFramesFrameImageUint8Handler = defineHandler({
  param: v.object({
    frame: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    id: v.string(),
  }),
  query: v.partial(
    v.object({
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      returnUnsupportedImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
})

export const getInstancesIdFramesFrameMatlabHandler = defineHandler({
  param: v.object({
    frame: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    id: v.string(),
  }),
})

export const getInstancesIdFramesFrameNumpyHandler = defineHandler({
  param: v.object({
    frame: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    id: v.string(),
  }),
  query: v.partial(
    v.object({
      compress: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      rescale: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getInstancesIdFramesFramePreviewHandler = defineHandler({
  param: v.object({
    frame: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    id: v.string(),
  }),
  query: v.partial(
    v.object({
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      returnUnsupportedImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
})

export const getInstancesIdFramesFrameRawHandler = defineHandler({
  param: v.object({
    frame: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    id: v.string(),
  }),
})

export const getInstancesIdFramesFrameRawGzHandler = defineHandler({
  param: v.object({
    frame: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    id: v.string(),
  }),
})

export const getInstancesIdFramesFrameRenderedHandler = defineHandler({
  param: v.object({
    frame: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    id: v.string(),
  }),
  query: v.partial(
    v.object({
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      returnUnsupportedImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      smooth: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'window-center': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'window-width': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
})

export const getInstancesIdHeaderHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing the DICOM tags and their associated value'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      returnUnsupportedImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
})

export const getInstancesIdImageUint16Handler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      returnUnsupportedImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
})

export const getInstancesIdImageUint8Handler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      returnUnsupportedImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
})

export const getInstancesIdMatlabHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getInstancesIdMetadataHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const putInstancesIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const deleteInstancesIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const postInstancesIdModifyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
        Keep: v.pipe(
          v.array(v.string()),
          v.description(
            'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
          ),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
          ),
        ),
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        RemovePrivateTags: v.pipe(
          v.boolean(),
          v.description('Remove the private tags from the DICOM instances (defaults to `false`)'),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getInstancesIdModuleHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'ignore-length': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the DICOM instance'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      compress: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      rescale: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getInstancesIdPatientHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the parent DICOM patient'),
    v.metadata({
      examples: [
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

export const getInstancesIdPdfHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getInstancesIdPreviewHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      returnUnsupportedImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
})

export const postInstancesIdReconstructHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        ReconstructFiles: v.pipe(
          v.boolean(),
          v.description(
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getInstancesIdRenderedHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      returnUnsupportedImage: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      smooth: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'window-center': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'window-width': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
})

export const getInstancesIdSeriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the parent DICOM series'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'ignore-length': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing the DICOM tags and their associated value'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        DicomDiskSize: v.pipe(
          v.string(),
          v.description(
            'Size on the disk of the DICOM instances associated with the instance, expressed in bytes',
          ),
        ),
        DicomDiskSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size on the disk of the DICOM instances associated with the instance, expressed in megabytes (MB)',
          ),
        ),
        DicomUncompressedSize: v.pipe(
          v.string(),
          v.description(
            'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in bytes',
          ),
        ),
        DicomUncompressedSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in megabytes (MB)',
          ),
        ),
        DiskSize: v.pipe(
          v.string(),
          v.description(
            'Size of the instance on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
          ),
        ),
        DiskSizeMB: v.pipe(
          v.number(),
          v.description('Size of the instance on the disk, expressed in megabytes (MB)'),
        ),
        UncompressedSize: v.pipe(
          v.string(),
          v.description(
            'Size of the instance after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
          ),
        ),
        UncompressedSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size of the instance after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
          ),
        ),
      }),
    ),
    v.description(''),
    v.metadata({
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
    }),
  ),
})

export const getInstancesIdStudyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the parent DICOM study'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'ignore-length': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing the DICOM tags and their associated value'),
    v.metadata({
      examples: [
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
  query: v.partial(v.object({ expand: v.string() })),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing either the jobs identifiers, or detailed information about the reported jobs (if `expand` argument is provided)',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.any(),
    v.description('JSON object detailing the job'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  response: v.pipe(v.any(), v.description('Empty JSON object in the case of a success')),
})

export const postJobsIdPauseHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(v.any(), v.description('Empty JSON object in the case of a success')),
})

export const postJobsIdResubmitHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(v.any(), v.description('Empty JSON object in the case of a success')),
})

export const postJobsIdResumeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(v.any(), v.description('Empty JSON object in the case of a success')),
})

export const getJobsIdKeyHandler = defineHandler({
  param: v.object({ id: v.string(), key: v.string() }),
})

export const getModalitiesHandler = defineHandler({
  query: v.partial(v.object({ expand: v.string() })),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
    ),
  ),
})

export const getModalitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(v.any(), v.description('List of the available operations')),
})

export const putModalitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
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
})

export const deleteModalitiesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getModalitiesIdConfigurationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.any(),
    v.description('Configuration of the modality'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        CheckFind: v.pipe(
          v.boolean(),
          v.description(
            'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
          ),
        ),
        Timeout: v.pipe(v.number(), v.description('Timeout for the C-ECHO command, in seconds')),
      }),
    ),
    v.description(''),
  ),
})

export const postModalitiesIdFindHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.any(),
    v.description('Associative array containing the query on the values of the DICOM tags'),
  ),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
    ),
  ),
})

export const postModalitiesIdFindInstanceHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.any(),
    v.description('Associative array containing the query on the values of the DICOM tags'),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array describing the DICOM tags of the matching instances'),
  ),
})

export const postModalitiesIdFindPatientHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.any(),
    v.description('Associative array containing the query on the values of the DICOM tags'),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array describing the DICOM tags of the matching patients'),
  ),
})

export const postModalitiesIdFindSeriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.any(),
    v.description('Associative array containing the query on the values of the DICOM tags'),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array describing the DICOM tags of the matching series'),
  ),
})

export const postModalitiesIdFindStudyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.any(),
    v.description('Associative array containing the query on the values of the DICOM tags'),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array describing the DICOM tags of the matching studies'),
  ),
})

export const postModalitiesIdFindWorklistHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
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
          v.description('Associative array containing the filter on the values of the DICOM tags'),
        ),
        Short: v.pipe(
          v.boolean(),
          v.description('If set to `true`, report the DICOM tags in hexadecimal format'),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array describing the DICOM tags of the matching worklists'),
  ),
})

export const postModalitiesIdMoveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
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
        Timeout: v.pipe(v.number(), v.description('Timeout for the C-MOVE command, in seconds')),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const postModalitiesIdQueryHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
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
          v.description('Associative array containing the filter on the values of the DICOM tags'),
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
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(
          v.object({}),
          v.description('Identifier of the query, to be used with `/queries/{id}`'),
        ),
        Path: v.pipe(v.object({}), v.description('Root path to the query in the REST API')),
      }),
    ),
    v.description(''),
  ),
})

export const postModalitiesIdStorageCommitmentHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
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
  response: v.pipe(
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
})

export const postModalitiesIdStoreHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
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
          v.description('List of the Orthanc identifiers of all the DICOM resources to be sent'),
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
        Timeout: v.pipe(v.number(), v.description('Timeout for the C-STORE command, in seconds')),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const postModalitiesIdStoreStraightHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        SOPClassUID: v.pipe(
          v.string(),
          v.description('SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded'),
        ),
        SOPInstanceUID: v.pipe(
          v.string(),
          v.description('SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getPatientsHandler = defineHandler({
  query: v.partial(
    v.object({
      expand: v.string(),
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported patients (if `expand` argument is provided)',
    ),
    v.metadata({
      examples: [
        [
          '0946fcb6-cf12ab43-bad958c1-bf057ad5-0fc6f54c',
          'da39a3ee-5e6b4b0d-3255bfef-95601890-afd80709',
        ],
      ],
    }),
  ),
})

export const getPatientsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the DICOM patient'),
    v.metadata({
      examples: [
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

export const deletePatientsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postPatientsIdAnonymizeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        DicomVersion: v.pipe(
          v.string(),
          v.description(
            'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
          ),
        ),
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
        Keep: v.pipe(
          v.array(v.string()),
          v.description(
            'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        KeepPrivateTags: v.pipe(
          v.boolean(),
          v.description('Keep the private tags from the DICOM instances (defaults to `false`)'),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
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
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getPatientsIdArchiveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ filename: v.string(), transcode: v.string() })),
})

export const postPatientsIdArchiveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
          ),
        ),
        Priority: v.pipe(
          v.number(),
          v.description(
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Identifier of the job')),
        Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
      }),
    ),
    v.description(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    ),
  ),
})

export const getPatientsIdAttachmentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ full: v.string() })),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing the names of the attachments'),
    v.metadata({ examples: [[]] }),
  ),
})

export const getPatientsIdAttachmentsNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(
    v.any(),
    v.description('List of the available operations'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
  response: v.pipe(v.any(), v.description('Empty JSON object in the case of a success')),
})

export const deletePatientsIdAttachmentsNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const postPatientsIdAttachmentsNameCompressHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
})

export const getPatientsIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getPatientsIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getPatientsIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getPatientsIdAttachmentsNameDataHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getPatientsIdAttachmentsNameInfoHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing the information about the attachment'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getPatientsIdAttachmentsNameMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getPatientsIdAttachmentsNameSizeHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const postPatientsIdAttachmentsNameUncompressHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
})

export const postPatientsIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  response: v.pipe(v.any(), v.description('On success, a valid JSON object is returned')),
})

export const getPatientsIdInstancesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing information about the child DICOM instances'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'ignore-length': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ extended: v.string(), filename: v.string(), transcode: v.string() })),
})

export const postPatientsIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
          ),
        ),
        Extended: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
          ),
        ),
        Priority: v.pipe(
          v.number(),
          v.description(
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Identifier of the job')),
        Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
      }),
    ),
    v.description(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    ),
  ),
})

export const getPatientsIdMetadataHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
    ),
    v.metadata({ examples: [['LastUpdate']] }),
  ),
})

export const getPatientsIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const putPatientsIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const deletePatientsIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const postPatientsIdModifyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
        Keep: v.pipe(
          v.array(v.string()),
          v.description(
            'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
          ),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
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
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        RemovePrivateTags: v.pipe(
          v.boolean(),
          v.description('Remove the private tags from the DICOM instances (defaults to `false`)'),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getPatientsIdModuleHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'ignore-length': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the DICOM patient'),
    v.metadata({
      examples: [
        {
          '0010,0010': { Name: 'PatientName', Type: 'String', Value: 'INCISIX' },
          '0010,0020': { Name: 'PatientID', Type: 'String', Value: 'SOtNwu' },
        },
      ],
    }),
  ),
})

export const getPatientsIdProtectedHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const putPatientsIdProtectedHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postPatientsIdReconstructHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        ReconstructFiles: v.pipe(
          v.boolean(),
          v.description(
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getPatientsIdSeriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing information about the child DICOM series'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing the values of the DICOM tags'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        CountInstances: v.pipe(
          v.number(),
          v.description('Number of child instances within this patient'),
        ),
        CountSeries: v.pipe(
          v.number(),
          v.description('Number of child series within this patient'),
        ),
        CountStudies: v.pipe(
          v.number(),
          v.description('Number of child studies within this patient'),
        ),
        DicomDiskSize: v.pipe(
          v.string(),
          v.description(
            'Size on the disk of the DICOM instances associated with the patient, expressed in bytes',
          ),
        ),
        DicomDiskSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size on the disk of the DICOM instances associated with the patient, expressed in megabytes (MB)',
          ),
        ),
        DicomUncompressedSize: v.pipe(
          v.string(),
          v.description(
            'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in bytes',
          ),
        ),
        DicomUncompressedSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size on the disk of the uncompressed DICOM instances associated with the patient, expressed in megabytes (MB)',
          ),
        ),
        DiskSize: v.pipe(
          v.string(),
          v.description(
            'Size of the patient on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
          ),
        ),
        DiskSizeMB: v.pipe(
          v.number(),
          v.description('Size of the patient on the disk, expressed in megabytes (MB)'),
        ),
        UncompressedSize: v.pipe(
          v.string(),
          v.description(
            'Size of the patient after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
          ),
        ),
        UncompressedSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size of the patient after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
          ),
        ),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing information about the child DICOM studies'),
    v.metadata({
      examples: [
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
  query: v.partial(v.object({ expand: v.string() })),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing either the identifiers of the peers, or detailed information about the peers (if `expand` argument is provided)',
    ),
  ),
})

export const getPeersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(v.any(), v.description('List of the available operations')),
})

export const putPeersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        CertificateFile: v.pipe(
          v.string(),
          v.description('SSL certificate for the HTTPS connections'),
        ),
        CertificateKeyFile: v.pipe(
          v.string(),
          v.description('Key file for the SSL certificate for the HTTPS connections'),
        ),
        CertificateKeyPassword: v.pipe(
          v.string(),
          v.description('Key password for the SSL certificate for the HTTPS connections'),
        ),
        HttpHeaders: v.pipe(
          v.object({}),
          v.description('HTTP headers to be used for the connections to the remote peer'),
        ),
        Password: v.pipe(v.string(), v.description('Password for the credentials')),
        URL: v.pipe(
          v.string(),
          v.description(
            'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
          ),
        ),
        Username: v.pipe(v.string(), v.description('Username for the credentials')),
      }),
    ),
    v.description(''),
  ),
})

export const deletePeersIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getPeersIdConfigurationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.any(),
    v.description('Configuration of the peer'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        Compress: v.pipe(
          v.boolean(),
          v.description(
            'Whether to compress the DICOM instances using gzip before the actual sending',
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
          v.array(v.string()),
          v.description('List of the Orthanc identifiers of all the DICOM resources to be sent'),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode to the provided DICOM transfer syntax before the actual sending',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const postPeersIdStoreStraightHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(
          v.string(),
          v.description('Orthanc identifier of the DICOM instance in the remote Orthanc peer'),
        ),
        ParentPatient: v.pipe(
          v.string(),
          v.description('Orthanc identifier of the parent patient in the remote Orthanc peer'),
        ),
        ParentSeries: v.pipe(
          v.string(),
          v.description('Orthanc identifier of the parent series in the remote Orthanc peer'),
        ),
        ParentStudy: v.pipe(
          v.string(),
          v.description('Orthanc identifier of the parent study in the remote Orthanc peer'),
        ),
        Path: v.pipe(
          v.string(),
          v.description('Path to the DICOM instance in the remote Orthanc server'),
        ),
        Status: v.pipe(v.string(), v.description('Status of the store operation')),
      }),
    ),
    v.description(''),
  ),
})

export const getPeersIdSystemHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(v.any(), v.description('System information about the peer')),
})

export const getPluginsHandler = defineHandler({
  response: v.pipe(
    v.any(),
    v.description('JSON array containing the identifiers of the installed plugins'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing information about the plugin'),
    v.metadata({
      examples: [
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
  response: v.pipe(v.any(), v.description('JSON array containing the identifiers')),
})

export const getQueriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(v.any(), v.description('JSON array containing the list of operations')),
})

export const deleteQueriesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getQueriesIdAnswersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      expand: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing the indices of the answers, or detailed information about the reported answers (if `expand` argument is provided)',
    ),
  ),
})

export const getQueriesIdAnswersIndexHandler = defineHandler({
  param: v.object({ id: v.string(), index: v.string() }),
  response: v.pipe(v.any(), v.description('JSON array containing the list of operations')),
})

export const getQueriesIdAnswersIndexContentHandler = defineHandler({
  param: v.object({ id: v.string(), index: v.string() }),
  query: v.partial(
    v.object({
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(v.any(), v.description('JSON object containing the DICOM tags of the answer')),
})

export const postQueriesIdAnswersIndexQueryInstancesHandler = defineHandler({
  param: v.object({ id: v.string(), index: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Query: v.pipe(
          v.object({}),
          v.description('Associative array containing the filter on the values of the DICOM tags'),
        ),
        Timeout: v.pipe(
          v.number(),
          v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(
          v.object({}),
          v.description('Identifier of the query, to be used with `/queries/{id}`'),
        ),
        Path: v.pipe(v.object({}), v.description('Root path to the query in the REST API')),
      }),
    ),
    v.description(''),
  ),
})

export const postQueriesIdAnswersIndexQuerySeriesHandler = defineHandler({
  param: v.object({ id: v.string(), index: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Query: v.pipe(
          v.object({}),
          v.description('Associative array containing the filter on the values of the DICOM tags'),
        ),
        Timeout: v.pipe(
          v.number(),
          v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(
          v.object({}),
          v.description('Identifier of the query, to be used with `/queries/{id}`'),
        ),
        Path: v.pipe(v.object({}), v.description('Root path to the query in the REST API')),
      }),
    ),
    v.description(''),
  ),
})

export const postQueriesIdAnswersIndexQueryStudiesHandler = defineHandler({
  param: v.object({ id: v.string(), index: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Query: v.pipe(
          v.object({}),
          v.description('Associative array containing the filter on the values of the DICOM tags'),
        ),
        Timeout: v.pipe(
          v.number(),
          v.description('Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)'),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(
          v.object({}),
          v.description('Identifier of the query, to be used with `/queries/{id}`'),
        ),
        Path: v.pipe(v.object({}), v.description('Root path to the query in the REST API')),
      }),
    ),
    v.description(''),
  ),
})

export const postQueriesIdAnswersIndexRetrieveHandler = defineHandler({
  param: v.object({ id: v.string(), index: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        Full: v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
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
        Simplify: v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
          ),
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
            'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
          ),
        ),
        Timeout: v.pipe(v.number(), v.description('Timeout for the C-MOVE command, in seconds')),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getQueriesIdLevelHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getQueriesIdModalityHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getQueriesIdQueryHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(v.any(), v.description('Content of the original query')),
})

export const postQueriesIdRetrieveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        Full: v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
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
        Simplify: v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
          ),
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
            'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
          ),
        ),
        Timeout: v.pipe(v.number(), v.description('Timeout for the C-MOVE command, in seconds')),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      expand: v.string(),
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported series (if `expand` argument is provided)',
    ),
    v.metadata({
      examples: [
        [
          '318603c5-03e8cffc-a82b6ee1-3ccd3c1e-18d7e3bb',
          '7124dba7-09803f33-98b73826-33f14632-ea842d29',
        ],
      ],
    }),
  ),
})

export const getSeriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the DICOM series'),
    v.metadata({
      examples: [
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

export const deleteSeriesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postSeriesIdAnonymizeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        DicomVersion: v.pipe(
          v.string(),
          v.description(
            'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
          ),
        ),
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
        Keep: v.pipe(
          v.array(v.string()),
          v.description(
            'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        KeepPrivateTags: v.pipe(
          v.boolean(),
          v.description('Keep the private tags from the DICOM instances (defaults to `false`)'),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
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
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getSeriesIdArchiveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ filename: v.string(), transcode: v.string() })),
})

export const postSeriesIdArchiveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
          ),
        ),
        Priority: v.pipe(
          v.number(),
          v.description(
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Identifier of the job')),
        Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
      }),
    ),
    v.description(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    ),
  ),
})

export const getSeriesIdAttachmentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ full: v.string() })),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing the names of the attachments'),
    v.metadata({ examples: [[]] }),
  ),
})

export const getSeriesIdAttachmentsNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(
    v.any(),
    v.description('List of the available operations'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
  response: v.pipe(v.any(), v.description('Empty JSON object in the case of a success')),
})

export const deleteSeriesIdAttachmentsNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const postSeriesIdAttachmentsNameCompressHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
})

export const getSeriesIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getSeriesIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getSeriesIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getSeriesIdAttachmentsNameDataHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getSeriesIdAttachmentsNameInfoHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing the information about the attachment'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getSeriesIdAttachmentsNameMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getSeriesIdAttachmentsNameSizeHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const postSeriesIdAttachmentsNameUncompressHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
})

export const postSeriesIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  response: v.pipe(v.any(), v.description('On success, a valid JSON object is returned')),
})

export const getSeriesIdInstancesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing information about the child DICOM instances'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'ignore-length': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ extended: v.string(), filename: v.string(), transcode: v.string() })),
})

export const postSeriesIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
          ),
        ),
        Extended: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
          ),
        ),
        Priority: v.pipe(
          v.number(),
          v.description(
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Identifier of the job')),
        Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
      }),
    ),
    v.description(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    ),
  ),
})

export const getSeriesIdMetadataHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
    ),
    v.metadata({ examples: [['LastUpdate']] }),
  ),
})

export const getSeriesIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const putSeriesIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const deleteSeriesIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const postSeriesIdModifyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
        Keep: v.pipe(
          v.array(v.string()),
          v.description(
            'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
          ),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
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
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        RemovePrivateTags: v.pipe(
          v.boolean(),
          v.description('Remove the private tags from the DICOM instances (defaults to `false`)'),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getSeriesIdModuleHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'ignore-length': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the DICOM series'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      compress: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      rescale: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getSeriesIdOrderedSlicesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        Dicom: v.pipe(
          v.array(v.string()),
          v.description('Ordered list of paths to DICOM instances'),
        ),
        Slices: v.pipe(
          v.array(v.string()),
          v.description(
            'Ordered list of paths to frames. It is recommended to use this field, as it is also valid in the case of multiframe images.',
          ),
        ),
        SlicesShort: v.pipe(
          v.array(v.object({})),
          v.description('Same information as the `Slices` field, but in a compact form'),
        ),
        Type: v.pipe(
          v.string(),
          v.description('Can be `Volume` (for 3D volumes) or `Sequence` (notably for cine images)'),
        ),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the parent DICOM patient'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        ReconstructFiles: v.pipe(
          v.boolean(),
          v.description(
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getSeriesIdSharedTagsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing the values of the DICOM tags'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        CountInstances: v.pipe(
          v.number(),
          v.description('Number of child instances within this series'),
        ),
        DicomDiskSize: v.pipe(
          v.string(),
          v.description(
            'Size on the disk of the DICOM instances associated with the series, expressed in bytes',
          ),
        ),
        DicomDiskSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size on the disk of the DICOM instances associated with the series, expressed in megabytes (MB)',
          ),
        ),
        DicomUncompressedSize: v.pipe(
          v.string(),
          v.description(
            'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in bytes',
          ),
        ),
        DicomUncompressedSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in megabytes (MB)',
          ),
        ),
        DiskSize: v.pipe(
          v.string(),
          v.description(
            'Size of the series on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
          ),
        ),
        DiskSizeMB: v.pipe(
          v.number(),
          v.description('Size of the series on the disk, expressed in megabytes (MB)'),
        ),
        UncompressedSize: v.pipe(
          v.string(),
          v.description(
            'Size of the series after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
          ),
        ),
        UncompressedSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size of the series after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
          ),
        ),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the parent DICOM study'),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.partial(
      v.object({
        CountInstances: v.pipe(
          v.number(),
          v.description('Number of DICOM instances stored in Orthanc'),
        ),
        CountPatients: v.pipe(v.number(), v.description('Number of patients stored in Orthanc')),
        CountSeries: v.pipe(v.number(), v.description('Number of DICOM series stored in Orthanc')),
        CountStudies: v.pipe(
          v.number(),
          v.description('Number of DICOM studies stored in Orthanc'),
        ),
        TotalDiskSize: v.pipe(v.string(), v.description('Size of the storage area (in bytes)')),
        TotalDiskSizeMB: v.pipe(
          v.number(),
          v.description('Size of the storage area (in megabytes)'),
        ),
        TotalUncompressedSize: v.pipe(
          v.string(),
          v.description(
            'Total size of all the files once uncompressed (in bytes). This corresponds to `TotalDiskSize` if no compression is enabled, cf. `StorageCompression` configuration option',
          ),
        ),
        TotalUncompressedSizeMB: v.pipe(
          v.number(),
          v.description('Total size of all the files once uncompressed (in megabytes)'),
        ),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        Failures: v.pipe(
          v.array(v.object({})),
          v.description(
            'List of failures that have been encountered during the storage commitment request',
          ),
        ),
        RemoteAET: v.pipe(v.string(), v.description('AET of the remote DICOM modality')),
        Status: v.pipe(
          v.string(),
          v.description(
            'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
          ),
        ),
        Success: v.pipe(
          v.array(v.object({})),
          v.description(
            'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const postStorageCommitmentIdRemoveHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getStudiesHandler = defineHandler({
  query: v.partial(
    v.object({
      expand: v.string(),
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      since: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported studies (if `expand` argument is provided)',
    ),
    v.metadata({
      examples: [
        [
          '6c65289b-db2fcb71-7eaf73f4-8e12470c-a4d6d7cf',
          '6b9e19d9-62094390-5f9ddb01-4a191ae7-9766b715',
        ],
      ],
    }),
  ),
})

export const getStudiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the DICOM study'),
    v.metadata({
      examples: [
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

export const deleteStudiesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postStudiesIdAnonymizeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        DicomVersion: v.pipe(
          v.string(),
          v.description(
            'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
          ),
        ),
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
        Keep: v.pipe(
          v.array(v.string()),
          v.description(
            'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        KeepPrivateTags: v.pipe(
          v.boolean(),
          v.description('Keep the private tags from the DICOM instances (defaults to `false`)'),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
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
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getStudiesIdArchiveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ filename: v.string(), transcode: v.string() })),
})

export const postStudiesIdArchiveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
          ),
        ),
        Priority: v.pipe(
          v.number(),
          v.description(
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Identifier of the job')),
        Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
      }),
    ),
    v.description(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    ),
  ),
})

export const getStudiesIdAttachmentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ full: v.string() })),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing the names of the attachments'),
    v.metadata({ examples: [[]] }),
  ),
})

export const getStudiesIdAttachmentsNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(
    v.any(),
    v.description('List of the available operations'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
  response: v.pipe(v.any(), v.description('Empty JSON object in the case of a success')),
})

export const deleteStudiesIdAttachmentsNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const postStudiesIdAttachmentsNameCompressHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
})

export const getStudiesIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getStudiesIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getStudiesIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getStudiesIdAttachmentsNameDataHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getStudiesIdAttachmentsNameInfoHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing the information about the attachment'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getStudiesIdAttachmentsNameMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const getStudiesIdAttachmentsNameSizeHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const postStudiesIdAttachmentsNameUncompressHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
})

export const postStudiesIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  response: v.pipe(v.any(), v.description('On success, a valid JSON object is returned')),
})

export const getStudiesIdInstancesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing information about the child DICOM instances'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'ignore-length': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
    ),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ extended: v.string(), filename: v.string(), transcode: v.string() })),
})

export const postStudiesIdMediaHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
          ),
        ),
        Extended: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
          ),
        ),
        Priority: v.pipe(
          v.number(),
          v.description(
            'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Identifier of the job')),
        Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
      }),
    ),
    v.description(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    ),
  ),
})

export const postStudiesIdMergeHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, instructs Orthanc to keep a copy of the original resources in their source study. By default, the original resources are deleted from Orthanc.',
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
          v.array(v.string()),
          v.description(
            'The list of DICOM resources (studies, series, and/or instances) to be merged into the study of interest (mandatory option)',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getStudiesIdMetadataHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ expand: v.string() })),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
    ),
    v.metadata({ examples: [['LastUpdate']] }),
  ),
})

export const getStudiesIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
})

export const putStudiesIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const deleteStudiesIdMetadataNameHandler = defineHandler({
  param: v.object({ id: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'if-match': v.string() })),
})

export const postStudiesIdModifyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
        Keep: v.pipe(
          v.array(v.string()),
          v.description(
            'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
          ),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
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
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        RemovePrivateTags: v.pipe(
          v.boolean(),
          v.description('Remove the private tags from the DICOM instances (defaults to `false`)'),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getStudiesIdModuleHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'ignore-length': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the DICOM study'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'ignore-length': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the DICOM study'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('Information about the parent DICOM patient'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        ReconstructFiles: v.pipe(
          v.boolean(),
          v.description(
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getStudiesIdSeriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      requestedTags: v.string(),
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing information about the child DICOM series'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      short: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      simplify: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON object containing the values of the DICOM tags'),
    v.metadata({
      examples: [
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
  param: v.object({ id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        Instances: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of instances to be separated from the parent study. These instances must all be children of the same source study, that is specified in the URI.',
          ),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, instructs Orthanc to keep a copy of the original series/instances in the source study. By default, the original series/instances are deleted from Orthanc.',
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
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of tags that must be removed in the new study (from the same modules as in the `Replace` option)',
          ),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the new study. These tags must be part of the "Patient Module Attributes" or the "General Study Module Attributes", as specified by the DICOM 2011 standard in Tables C.7-1 and C.7-3.',
          ),
        ),
        Series: v.pipe(
          v.array(v.string()),
          v.description(
            'The list of series to be separated from the parent study. These series must all be children of the same source study, that is specified in the URI.',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const getStudiesIdStatisticsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        CountInstances: v.pipe(
          v.number(),
          v.description('Number of child instances within this study'),
        ),
        CountSeries: v.pipe(v.number(), v.description('Number of child series within this study')),
        DicomDiskSize: v.pipe(
          v.string(),
          v.description(
            'Size on the disk of the DICOM instances associated with the study, expressed in bytes',
          ),
        ),
        DicomDiskSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size on the disk of the DICOM instances associated with the study, expressed in megabytes (MB)',
          ),
        ),
        DicomUncompressedSize: v.pipe(
          v.string(),
          v.description(
            'Size on the disk of the uncompressed DICOM instances associated with the study, expressed in bytes',
          ),
        ),
        DicomUncompressedSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size on the disk of the uncompressed DICOM instances associated with the study, expressed in megabytes (MB)',
          ),
        ),
        DiskSize: v.pipe(
          v.string(),
          v.description(
            'Size of the study on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
          ),
        ),
        DiskSizeMB: v.pipe(
          v.number(),
          v.description('Size of the study on the disk, expressed in megabytes (MB)'),
        ),
        UncompressedSize: v.pipe(
          v.string(),
          v.description(
            'Size of the study after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
          ),
        ),
        UncompressedSizeMB: v.pipe(
          v.number(),
          v.description(
            'Size of the study after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
          ),
        ),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.partial(
      v.object({
        ApiVersion: v.pipe(v.number(), v.description('Version of the REST API')),
        CheckRevisions: v.pipe(
          v.boolean(),
          v.description(
            'Whether Orthanc handle revisions of metadata and attachments to deal with multiple writers (new in Orthanc 1.9.2)',
          ),
        ),
        DatabaseBackendPlugin: v.pipe(
          v.string(),
          v.description(
            'Information about the installed database index plugin (`null` if no such plugin is installed)',
          ),
        ),
        DatabaseServerIdentifier: v.pipe(
          v.string(),
          v.description(
            'ID of the server in the database (when running multiple Orthanc on the same DB)',
          ),
        ),
        DatabaseVersion: v.pipe(
          v.number(),
          v.description(
            'Version of the database: https://book.orthanc-server.com/developers/db-versioning.html',
          ),
        ),
        DicomAet: v.pipe(v.string(), v.description('The DICOM AET of Orthanc')),
        DicomPort: v.pipe(v.number(), v.description('The port to the DICOM server of Orthanc')),
        HttpPort: v.pipe(v.number(), v.description('The port to the HTTP server of Orthanc')),
        IngestTranscoding: v.pipe(
          v.string(),
          v.description(
            'Whether instances are transcoded when ingested into Orthanc (`` if no transcoding is performed) (new in Orthanc 1.11.0)',
          ),
        ),
        IsHttpServerSecure: v.pipe(
          v.boolean(),
          v.description(
            'Whether the REST API is properly secured (assuming no reverse proxy is in use): https://book.orthanc-server.com/faq/security.html#securing-the-http-server',
          ),
        ),
        MainDicomTags: v.pipe(
          v.object({}),
          v.description(
            'The list of MainDicomTags saved in DB for each resource level (new in Orthanc 1.11.0)',
          ),
        ),
        MaximumStorageMode: v.pipe(
          v.string(),
          v.description('The configured MaximumStorageMode (new in Orthanc 1.11.3)'),
        ),
        MaximumStorageSize: v.pipe(
          v.number(),
          v.description('The configured MaximumStorageSize in MB (new in Orthanc 1.11.3)'),
        ),
        Name: v.pipe(
          v.string(),
          v.description('The name of the Orthanc server, cf. the `Name` configuration option'),
        ),
        OverwriteInstances: v.pipe(
          v.boolean(),
          v.description(
            'Whether instances are overwritten when re-ingested (new in Orthanc 1.11.0)',
          ),
        ),
        PluginsEnabled: v.pipe(
          v.boolean(),
          v.description('Whether Orthanc was built with support for plugins'),
        ),
        StorageAreaPlugin: v.pipe(
          v.string(),
          v.description(
            'Information about the installed storage area plugin (`null` if no such plugin is installed)',
          ),
        ),
        StorageCompression: v.pipe(
          v.boolean(),
          v.description('Whether storage compression is enabled (new in Orthanc 1.11.0)'),
        ),
        Version: v.pipe(v.string(), v.description('Version of Orthanc')),
      }),
    ),
    v.description(''),
    v.metadata({
      examples: [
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
  response: v.pipe(
    v.any(),
    v.description('List of the available operations'),
    v.metadata({
      examples: [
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
  response: v.pipe(v.any(), v.description('JSON array containing the transfer syntax UIDs')),
})

export const putToolsAcceptedTransferSyntaxesHandler = defineHandler({
  json: v.pipe(
    v.any(),
    v.description(
      'JSON array containing a list of transfer syntax UIDs to be accepted. Wildcards `?` and `*` are accepted.',
    ),
  ),
  response: v.pipe(
    v.any(),
    v.description('JSON array containing the now-accepted transfer syntax UIDs'),
  ),
})

export const postToolsBulkAnonymizeHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        DicomVersion: v.pipe(
          v.string(),
          v.description(
            'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
          ),
        ),
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
        Keep: v.pipe(
          v.array(v.string()),
          v.description(
            'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        KeepPrivateTags: v.pipe(
          v.boolean(),
          v.description('Keep the private tags from the DICOM instances (defaults to `false`)'),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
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
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Resources: v.pipe(
          v.array(v.string()),
          v.description(
            'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description('The list of all the resources that have been created by this anonymization'),
  ),
})

export const postToolsBulkContentHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        Full: v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
          ),
        ),
        Level: v.pipe(
          v.string(),
          v.description(
            'This optional argument specifies the level of interest (can be `Patient`, `Study`, `Series` or `Instance`). Orthanc will loop over the items inside `Resources`, and explore upward or downward in the DICOM hierarchy in order to find the level of interest.',
          ),
        ),
        Metadata: v.pipe(
          v.boolean(),
          v.description(
            'If set to `true` (default value), the metadata associated with the resources will also be retrieved.',
          ),
        ),
        Resources: v.pipe(
          v.array(v.string()),
          v.description(
            'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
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
})

export const postToolsBulkDeleteHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        Resources: v.pipe(
          v.array(v.string()),
          v.description(
            'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const postToolsBulkModifyHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
          ),
        ),
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
          ),
        ),
        Keep: v.pipe(
          v.array(v.string()),
          v.description(
            'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
          ),
        ),
        KeepSource: v.pipe(
          v.boolean(),
          v.description(
            'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
          ),
        ),
        Level: v.pipe(
          v.string(),
          v.description(
            'Level of the modification (`Patient`, `Study`, `Series` or `Instance`). If absent, the level defaults to `Instance`, but is set to `Patient` if `PatientID` is modified, to `Study` if `StudyInstanceUID` is modified, or to `Series` if `SeriesInstancesUID` is modified. (new in Orthanc 1.9.7)',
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
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Replace`'),
        ),
        Remove: v.pipe(
          v.array(v.string()),
          v.description(
            'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        RemovePrivateTags: v.pipe(
          v.boolean(),
          v.description('Remove the private tags from the DICOM instances (defaults to `false`)'),
        ),
        Replace: v.pipe(
          v.object({}),
          v.description(
            'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
          ),
        ),
        Resources: v.pipe(
          v.array(v.string()),
          v.description(
            'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
          ),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('In asynchronous mode, identifier of the job')),
        Path: v.pipe(
          v.string(),
          v.description('In asynchronous mode, path to access the job in the REST API'),
        ),
      }),
    ),
    v.description('The list of all the resources that have been altered by this modification'),
  ),
})

export const postToolsCreateArchiveHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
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
          v.description('The list of Orthanc identifiers of interest.'),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Identifier of the job')),
        Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
      }),
    ),
    v.description(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    ),
  ),
})

export const postToolsCreateDicomHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        Content: v.pipe(
          v.string(),
          v.description(
            'This field can be used to embed an image (pixel data) or a PDF inside the created DICOM instance. The PNG image, the JPEG image or the PDF file must be provided using their [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme). This field can possibly contain a JSON array, in which case a DICOM series is created containing one DICOM instance for each item in the `Content` field.',
          ),
        ),
        Force: v.pipe(
          v.boolean(),
          v.description(
            'Avoid the consistency checks for the DICOM tags that enforce the DICOM model of the real-world. You can notably use this flag if you need to manually set the tags `StudyInstanceUID`, `SeriesInstanceUID`, or `SOPInstanceUID`. Be careful with this feature.',
          ),
        ),
        InterpretBinaryTags: v.pipe(
          v.boolean(),
          v.description(
            'If some value in the `Tags` associative array is formatted according to some [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme), whether this value is decoded to a binary value or kept as such (`true` by default)',
          ),
        ),
        Parent: v.pipe(
          v.string(),
          v.description(
            'If present, the newly created instance will be attached to the parent DICOM resource whose Orthanc identifier is contained in this field. The DICOM tags of the parent modules in the DICOM hierarchy will be automatically copied to the newly created instance.',
          ),
        ),
        PrivateCreator: v.pipe(
          v.string(),
          v.description('The private creator to be used for private tags in `Tags`'),
        ),
        Tags: v.pipe(
          v.object({}),
          v.description('Associative array containing the tags of the new instance to be created'),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Orthanc identifier of the newly created instance')),
        Path: v.pipe(v.string(), v.description('Path to access the instance in the REST API')),
      }),
    ),
    v.description(''),
  ),
})

export const postToolsCreateMediaHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
          ),
        ),
        Extended: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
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
          v.description('The list of Orthanc identifiers of interest.'),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Identifier of the job')),
        Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
      }),
    ),
    v.description(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    ),
  ),
})

export const postToolsCreateMediaExtendedHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        Asynchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
          ),
        ),
        Extended: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `true`.',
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
          v.description('The list of Orthanc identifiers of interest.'),
        ),
        Synchronous: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
          ),
        ),
        Transcode: v.pipe(
          v.string(),
          v.description(
            'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        ID: v.pipe(v.string(), v.description('Identifier of the job')),
        Path: v.pipe(v.string(), v.description('Path to access the job in the REST API')),
      }),
    ),
    v.description(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    ),
  ),
})

export const getToolsDefaultEncodingHandler = defineHandler({})

export const putToolsDefaultEncodingHandler = defineHandler({})

export const getToolsDicomConformanceHandler = defineHandler({})

export const postToolsDicomEchoHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        AET: v.pipe(v.string(), v.description('AET of the remote DICOM modality')),
        CheckFind: v.pipe(
          v.boolean(),
          v.description(
            'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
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
        Timeout: v.pipe(v.number(), v.description('Timeout for the C-ECHO command, in seconds')),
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
})

export const postToolsExecuteScriptHandler = defineHandler({})

export const postToolsFindHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        CaseSensitive: v.pipe(
          v.boolean(),
          v.description(
            'Enable case-sensitive search for PN value representations (defaults to configuration option `CaseSensitivePN`)',
          ),
        ),
        Expand: v.pipe(
          v.boolean(),
          v.description(
            'Also retrieve the content of the matching resources, not only their Orthanc identifiers',
          ),
        ),
        Full: v.pipe(
          v.boolean(),
          v.description(
            'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
          ),
        ),
        Level: v.pipe(
          v.string(),
          v.description('Level of the query (`Patient`, `Study`, `Series` or `Instance`)'),
        ),
        Limit: v.pipe(v.number(), v.description('Limit the number of reported resources')),
        Query: v.pipe(
          v.object({}),
          v.description('Associative array containing the filter on the values of the DICOM tags'),
        ),
        RequestedTags: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of DICOM tags to include in the response (applicable only if "Expand" is set to true).  The tags requested tags are returned in the \'RequestedTags\' field in the response.  Note that, if you are requesting tags that are not listed in the Main Dicom Tags stored in DB, building the response might be slow since Orthanc will need to access the DICOM files.  If not specified, Orthanc will return all Main Dicom Tags to keep backward compatibility with Orthanc prior to 1.11.0.',
          ),
        ),
        Short: v.pipe(
          v.boolean(),
          v.description('If set to `true`, report the DICOM tags in hexadecimal format'),
        ),
        Since: v.pipe(
          v.number(),
          v.description(
            'Show only the resources since the provided index (in conjunction with `Limit`)',
          ),
        ),
      }),
    ),
    v.description(''),
  ),
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported resources (if `Expand` argument is `true`)',
    ),
  ),
})

export const getToolsGenerateUidHandler = defineHandler({ query: v.object({ level: v.string() }) })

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
  response: v.pipe(
    v.any(),
    v.description(
      'JSON array containing a list of matching Orthanc resources, each item in the list corresponding to a JSON object with the fields `Type`, `ID` and `Path` identifying one DICOM resource that is stored by Orthanc',
    ),
  ),
})

export const getToolsMetricsHandler = defineHandler({})

export const putToolsMetricsHandler = defineHandler({})

export const getToolsMetricsPrometheusHandler = defineHandler({})

export const getToolsNowHandler = defineHandler({})

export const getToolsNowLocalHandler = defineHandler({})

export const postToolsReconstructHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        ReconstructFiles: v.pipe(
          v.boolean(),
          v.description(
            "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
          ),
        ),
      }),
    ),
    v.description(''),
  ),
})

export const postToolsResetHandler = defineHandler({})

export const postToolsShutdownHandler = defineHandler({})

export const getToolsUnknownSopClassAcceptedHandler = defineHandler({})

export const putToolsUnknownSopClassAcceptedHandler = defineHandler({})
