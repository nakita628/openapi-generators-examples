import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getChangesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'Changes?': type(type({})).array().describe('The individual changes'),
      'Done?': type('boolean').describe(
        'Whether the last reported change is the last of the full history',
      ),
      'Last?': type('number').describe(
        'The index of the last reported change, can be used for the `since` argument in subsequent calls to this route',
      ),
    }).describe('The list of changes')['~standard'],
  },
})

export const deleteChangesHandler = defineHandler({})

export const getExportsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': type('unknown').describe('The list of exports')['~standard'] },
})

export const deleteExportsHandler = defineHandler({})

export const getInstancesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported instances (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const postInstancesHandler = defineHandler({
  response: {
    '~standard': type({
      'ID?': type('string').describe('Orthanc identifier of the new instance'),
      'ParentPatient?': type('string').describe('Orthanc identifier of the parent patient'),
      'ParentSeries?': type('string').describe('Orthanc identifier of the parent series'),
      'ParentStudy?': type('string').describe('Orthanc identifier of the parent study'),
      'Path?': type('string').describe('Path to the new instance in the REST API'),
      'Status?': type('string').describe(
        'Can be `Success`, `AlreadyStored`, `Failure`, or `FilteredOut` (removed by some `NewInstanceFilter`)',
      ),
    }).describe(
      'Information about the uploaded instance, or list of information for each uploaded instance in the case of ZIP archive',
    )['~standard'],
  },
})

export const getInstancesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the DICOM instance')['~standard'],
  },
})

export const deleteInstancesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postInstancesIdAnonymizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
      'PrivateCreator?': type('string').describe(
        'The private creator to be used for private tags in `Replace`',
      ),
      'Remove?': type('string[]').describe(
        'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
      ),
      'Replace?': type({}).describe(
        'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
      ),
      'Transcode?': type('string').describe(
        'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
      ),
    }).describe('')['~standard'],
  },
})

export const getInstancesIdAttachmentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'full?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('JSON array containing the names of the attachments')[
      '~standard'
    ],
  },
})

export const getInstancesIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('List of the available operations')['~standard'],
  },
})

export const putInstancesIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('Empty JSON object in the case of a success')[
      '~standard'
    ],
  },
})

export const deleteInstancesIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const postInstancesIdAttachmentsNameCompressHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const getInstancesIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getInstancesIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getInstancesIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getInstancesIdAttachmentsNameDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getInstancesIdAttachmentsNameInfoHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON object containing the information about the attachment',
    )['~standard'],
  },
})

export const getInstancesIdAttachmentsNameIsCompressedHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getInstancesIdAttachmentsNameMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getInstancesIdAttachmentsNameSizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const postInstancesIdAttachmentsNameUncompressHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const postInstancesIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('On success, a valid JSON object is returned')[
      '~standard'
    ],
  },
})

export const getInstancesIdContentHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ '...': 'string' })['~standard'] },
})

export const postInstancesIdExportHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getInstancesIdFileHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('The DICOM instance, in DICOMweb JSON format')[
      '~standard'
    ],
  },
})

export const getInstancesIdFramesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('The list of the indices of the available frames')[
      '~standard'
    ],
  },
})

export const getInstancesIdFramesFrameHandler = defineHandler({
  param: { '~standard': type({ frame: 'string', id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('List of the available operations')['~standard'],
  },
})

export const getInstancesIdFramesFrameImageInt16Handler = defineHandler({
  param: {
    '~standard': type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const getInstancesIdFramesFrameImageUint16Handler = defineHandler({
  param: {
    '~standard': type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const getInstancesIdFramesFrameImageUint8Handler = defineHandler({
  param: {
    '~standard': type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const getInstancesIdFramesFrameMatlabHandler = defineHandler({
  param: {
    '~standard': type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: 'string',
    })['~standard'],
  },
})

export const getInstancesIdFramesFrameNumpyHandler = defineHandler({
  param: {
    '~standard': type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'compress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rescale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getInstancesIdFramesFramePreviewHandler = defineHandler({
  param: {
    '~standard': type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const getInstancesIdFramesFrameRawHandler = defineHandler({
  param: {
    '~standard': type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: 'string',
    })['~standard'],
  },
})

export const getInstancesIdFramesFrameRawGzHandler = defineHandler({
  param: {
    '~standard': type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: 'string',
    })['~standard'],
  },
})

export const getInstancesIdFramesFrameRenderedHandler = defineHandler({
  param: {
    '~standard': type({
      frame: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      id: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'smooth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'window-center?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'window-width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const getInstancesIdHeaderHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON object containing the DICOM tags and their associated value',
    )['~standard'],
  },
})

export const getInstancesIdImageInt16Handler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const getInstancesIdImageUint16Handler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const getInstancesIdImageUint8Handler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const getInstancesIdMatlabHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getInstancesIdMetadataHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getInstancesIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const putInstancesIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const deleteInstancesIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const postInstancesIdModifyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Force?': type('boolean').describe(
        'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
      ),
      'Keep?': type('string[]').describe(
        'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
      ),
      'KeepSource?': type('boolean').describe(
        'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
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
      'Transcode?': type('string').describe(
        'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
      ),
    }).describe('')['~standard'],
  },
})

export const getInstancesIdModuleHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the DICOM instance')['~standard'],
  },
})

export const getInstancesIdNumpyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'compress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rescale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getInstancesIdPatientHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the parent DICOM patient')[
      '~standard'
    ],
  },
})

export const getInstancesIdPdfHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getInstancesIdPreviewHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const postInstancesIdReconstructHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ReconstructFiles?': type('boolean').describe(
        "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
      ),
    }).describe('')['~standard'],
  },
})

export const getInstancesIdRenderedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quality?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'returnUnsupportedImage?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'smooth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'window-center?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'window-width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
})

export const getInstancesIdSeriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the parent DICOM series')['~standard'],
  },
})

export const getInstancesIdSimplifiedTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON object containing the DICOM tags and their associated value',
    )['~standard'],
  },
})

export const getInstancesIdStatisticsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'DicomDiskSize?': type('string').describe(
        'Size on the disk of the DICOM instances associated with the instance, expressed in bytes',
      ),
      'DicomDiskSizeMB?': type('number').describe(
        'Size on the disk of the DICOM instances associated with the instance, expressed in megabytes (MB)',
      ),
      'DicomUncompressedSize?': type('string').describe(
        'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in bytes',
      ),
      'DicomUncompressedSizeMB?': type('number').describe(
        'Size on the disk of the uncompressed DICOM instances associated with the instance, expressed in megabytes (MB)',
      ),
      'DiskSize?': type('string').describe(
        'Size of the instance on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
      ),
      'DiskSizeMB?': type('number').describe(
        'Size of the instance on the disk, expressed in megabytes (MB)',
      ),
      'UncompressedSize?': type('string').describe(
        'Size of the instance after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
      ),
      'UncompressedSizeMB?': type('number').describe(
        'Size of the instance after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
      ),
    }).describe('')['~standard'],
  },
})

export const getInstancesIdStudyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the parent DICOM study')['~standard'],
  },
})

export const getInstancesIdTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON object containing the DICOM tags and their associated value',
    )['~standard'],
  },
})

export const getJobsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing either the jobs identifiers, or detailed information about the reported jobs (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getJobsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type('unknown').describe('JSON object detailing the job')['~standard'] },
})

export const postJobsIdCancelHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('Empty JSON object in the case of a success')[
      '~standard'
    ],
  },
})

export const postJobsIdPauseHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('Empty JSON object in the case of a success')[
      '~standard'
    ],
  },
})

export const postJobsIdResubmitHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('Empty JSON object in the case of a success')[
      '~standard'
    ],
  },
})

export const postJobsIdResumeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('Empty JSON object in the case of a success')[
      '~standard'
    ],
  },
})

export const getJobsIdKeyHandler = defineHandler({
  param: { '~standard': type({ id: 'string', key: 'string' })['~standard'] },
})

export const getModalitiesHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing either the identifiers of the modalities, or detailed information about the modalities (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getModalitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('List of the available operations')['~standard'],
  },
})

export const putModalitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'AET?': type('string').describe('AET of the remote DICOM modality'),
      'AllowEcho?': type('boolean').describe(
        'Whether to accept C-ECHO SCU commands issued by the remote modality',
      ),
      'AllowFind?': type('boolean').describe(
        'Whether to accept C-FIND SCU commands issued by the remote modality',
      ),
      'AllowFindWorklist?': type('boolean').describe(
        'Whether to accept C-FIND SCU commands for worklists issued by the remote modality',
      ),
      'AllowGet?': type('boolean').describe(
        'Whether to accept C-GET SCU commands issued by the remote modality',
      ),
      'AllowMove?': type('boolean').describe(
        'Whether to accept C-MOVE SCU commands issued by the remote modality',
      ),
      'AllowStorageCommitment?': type('boolean').describe(
        'Whether to accept storage commitment requests issued by the remote modality',
      ),
      'AllowStore?': type('boolean').describe(
        'Whether to accept C-STORE SCU commands issued by the remote modality',
      ),
      'AllowTranscoding?': type('boolean').describe(
        'Whether to allow transcoding for operations initiated by this modality. This option applies to Orthanc C-GET SCP and to Orthanc C-STORE SCU. It only has an effect if the global option `EnableTranscoding` is set to `true`.',
      ),
      'Host?': type('string').describe(
        'Host address of the remote DICOM modality (typically, an IP address)',
      ),
      'Manufacturer?': type('string').describe(
        'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
      ),
      'Port?': type('number').describe('TCP port of the remote DICOM modality'),
      'UseDicomTls?': type('boolean').describe(
        'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
      ),
    }).describe('')['~standard'],
  },
})

export const deleteModalitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getModalitiesIdConfigurationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type('unknown').describe('Configuration of the modality')['~standard'] },
})

export const postModalitiesIdEchoHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'CheckFind?': type('boolean').describe(
        'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
      ),
      'Timeout?': type('number').describe('Timeout for the C-ECHO command, in seconds'),
    }).describe('')['~standard'],
  },
})

export const postModalitiesIdFindHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type('unknown').describe(
      'Associative array containing the query on the values of the DICOM tags',
    )['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array describing the DICOM tags of the matching patients, embedding the matching studies, then the matching series.',
    )['~standard'],
  },
})

export const postModalitiesIdFindInstanceHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type('unknown').describe(
      'Associative array containing the query on the values of the DICOM tags',
    )['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array describing the DICOM tags of the matching instances',
    )['~standard'],
  },
})

export const postModalitiesIdFindPatientHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type('unknown').describe(
      'Associative array containing the query on the values of the DICOM tags',
    )['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array describing the DICOM tags of the matching patients',
    )['~standard'],
  },
})

export const postModalitiesIdFindSeriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type('unknown').describe(
      'Associative array containing the query on the values of the DICOM tags',
    )['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array describing the DICOM tags of the matching series',
    )['~standard'],
  },
})

export const postModalitiesIdFindStudyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type('unknown').describe(
      'Associative array containing the query on the values of the DICOM tags',
    )['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array describing the DICOM tags of the matching studies',
    )['~standard'],
  },
})

export const postModalitiesIdFindWorklistHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Full?': type('boolean').describe(
        'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
      ),
      'Query?': type({}).describe(
        'Associative array containing the filter on the values of the DICOM tags',
      ),
      'Short?': type('boolean').describe(
        'If set to `true`, report the DICOM tags in hexadecimal format',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array describing the DICOM tags of the matching worklists',
    )['~standard'],
  },
})

export const postModalitiesIdMoveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Asynchronous?': type('boolean').describe(
        'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
      ),
      'Level?': type('string').describe(
        'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
      ),
      'LocalAet?': type('string').describe(
        'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
      ),
      'Permissive?': type('boolean').describe(
        'If `true`, ignore errors during the individual steps of the job.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Resources?': type(type({}))
        .array()
        .describe('List of queries identifying all the DICOM resources to be sent'),
      'Synchronous?': type('boolean').describe(
        'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
      ),
      'TargetAet?': type('string').describe(
        'Target AET that will be used by the remote DICOM modality as a target for its C-STORE SCU commands, defaults to `DicomAet` configuration option in order to do a simple query/retrieve',
      ),
      'Timeout?': type('number').describe('Timeout for the C-MOVE command, in seconds'),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const postModalitiesIdQueryHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Level?': type('string').describe(
        'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
      ),
      'LocalAet?': type('string').describe(
        'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
      ),
      'Normalize?': type('boolean').describe(
        'Whether to normalize the query, i.e. whether to wipe out from the query, the DICOM tags that are not applicable for the query-retrieve level of interest',
      ),
      'Query?': type({}).describe(
        'Associative array containing the filter on the values of the DICOM tags',
      ),
      'Timeout?': type('number').describe(
        'Timeout for the C-FIND command and subsequent C-MOVE retrievals, in seconds (new in Orthanc 1.9.1)',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
      'Path?': type({}).describe('Root path to the query in the REST API'),
    }).describe('')['~standard'],
  },
})

export const postModalitiesIdStorageCommitmentHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'DicomInstances?': type(type({}))
        .array()
        .describe(
          'List of DICOM resources that are not necessarily stored within Orthanc, but that must be checked by storage commitment. This is a list of JSON objects that must contain the `SOPClassUID` and `SOPInstanceUID` fields.',
        ),
      'Resources?': type('string[]').describe(
        'List of the Orthanc identifiers of the DICOM resources to be checked by storage commitment',
      ),
      'Timeout?': type('number').describe(
        'Timeout for the storage commitment command (new in Orthanc 1.9.1)',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type({}).describe(
        'Identifier of the storage commitment report, to be used with `/storage-commitment/{id}`',
      ),
      'Path?': type({}).describe('Root path to the storage commitment report in the REST API'),
    }).describe('')['~standard'],
  },
})

export const postModalitiesIdStoreHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Asynchronous?': type('boolean').describe(
        'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
      ),
      'CalledAet?': type('string').describe(
        'Called AET that is used for this commands, defaults to `AET` configuration option. Allows you to overwrite the destination AET for a specific operation.',
      ),
      'Host?': type('string').describe(
        'Host that is used for this commands, defaults to `Host` configuration option. Allows you to overwrite the destination host for a specific operation.',
      ),
      'LocalAet?': type('string').describe(
        'Local AET that is used for this commands, defaults to `DicomAet` configuration option. Ignored if `DicomModalities` already sets `LocalAet` for this modality.',
      ),
      'MoveOriginatorAet?': type('string').describe(
        'Move originator AET that is used for this commands, in order to fake a C-MOVE SCU',
      ),
      'MoveOriginatorID?': type('number').describe(
        'Move originator ID that is used for this commands, in order to fake a C-MOVE SCU',
      ),
      'Permissive?': type('boolean').describe(
        'If `true`, ignore errors during the individual steps of the job.',
      ),
      'Port?': type('number').describe(
        'Port that is used for this commands, defaults to `Port` configuration option. Allows you to overwrite the destination port for a specific operation.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Resources?': type('string[]').describe(
        'List of the Orthanc identifiers of all the DICOM resources to be sent',
      ),
      'StorageCommitment?': type('boolean').describe(
        'Whether to chain C-STORE with DICOM storage commitment to validate the success of the transmission: https://book.orthanc-server.com/users/storage-commitment.html#chaining-c-store-with-storage-commitment',
      ),
      'Synchronous?': type('boolean').describe(
        'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
      ),
      'Timeout?': type('number').describe('Timeout for the C-STORE command, in seconds'),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const postModalitiesIdStoreStraightHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'SOPClassUID?': type('string').describe(
        'SOP class UID of the DICOM instance, if the C-STORE SCU has succeeded',
      ),
      'SOPInstanceUID?': type('string').describe(
        'SOP instance UID of the DICOM instance, if the C-STORE SCU has succeeded',
      ),
    }).describe('')['~standard'],
  },
})

export const getPatientsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported patients (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getPatientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the DICOM patient')['~standard'],
  },
})

export const deletePatientsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postPatientsIdAnonymizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const getPatientsIdArchiveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'filename?': 'string', 'transcode?': 'string' })['~standard'] },
})

export const postPatientsIdArchiveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('Identifier of the job'),
      'Path?': type('string').describe('Path to access the job in the REST API'),
    }).describe(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    )['~standard'],
  },
})

export const getPatientsIdAttachmentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'full?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('JSON array containing the names of the attachments')[
      '~standard'
    ],
  },
})

export const getPatientsIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('List of the available operations')['~standard'],
  },
})

export const putPatientsIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('Empty JSON object in the case of a success')[
      '~standard'
    ],
  },
})

export const deletePatientsIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const postPatientsIdAttachmentsNameCompressHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const getPatientsIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getPatientsIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getPatientsIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getPatientsIdAttachmentsNameDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getPatientsIdAttachmentsNameInfoHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON object containing the information about the attachment',
    )['~standard'],
  },
})

export const getPatientsIdAttachmentsNameIsCompressedHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getPatientsIdAttachmentsNameMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getPatientsIdAttachmentsNameSizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const postPatientsIdAttachmentsNameUncompressHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const postPatientsIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('On success, a valid JSON object is returned')[
      '~standard'
    ],
  },
})

export const getPatientsIdInstancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing information about the child DICOM instances',
    )['~standard'],
  },
})

export const getPatientsIdInstancesTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
    )['~standard'],
  },
})

export const getPatientsIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'extended?': 'string', 'filename?': 'string', 'transcode?': 'string' })[
      '~standard'
    ],
  },
})

export const postPatientsIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('Identifier of the job'),
      'Path?': type('string').describe('Path to access the job in the REST API'),
    }).describe(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    )['~standard'],
  },
})

export const getPatientsIdMetadataHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getPatientsIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const putPatientsIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const deletePatientsIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const postPatientsIdModifyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const getPatientsIdModuleHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the DICOM patient')['~standard'],
  },
})

export const getPatientsIdProtectedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putPatientsIdProtectedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postPatientsIdReconstructHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ReconstructFiles?': type('boolean').describe(
        "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
      ),
    }).describe('')['~standard'],
  },
})

export const getPatientsIdSeriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing information about the child DICOM series',
    )['~standard'],
  },
})

export const getPatientsIdSharedTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('JSON object containing the values of the DICOM tags')[
      '~standard'
    ],
  },
})

export const getPatientsIdStatisticsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'CountInstances?': type('number').describe('Number of child instances within this patient'),
      'CountSeries?': type('number').describe('Number of child series within this patient'),
      'CountStudies?': type('number').describe('Number of child studies within this patient'),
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
    }).describe('')['~standard'],
  },
})

export const getPatientsIdStudiesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing information about the child DICOM studies',
    )['~standard'],
  },
})

export const getPeersHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing either the identifiers of the peers, or detailed information about the peers (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getPeersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('List of the available operations')['~standard'],
  },
})

export const putPeersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'CertificateFile?': type('string').describe('SSL certificate for the HTTPS connections'),
      'CertificateKeyFile?': type('string').describe(
        'Key file for the SSL certificate for the HTTPS connections',
      ),
      'CertificateKeyPassword?': type('string').describe(
        'Key password for the SSL certificate for the HTTPS connections',
      ),
      'HttpHeaders?': type({}).describe(
        'HTTP headers to be used for the connections to the remote peer',
      ),
      'Password?': type('string').describe('Password for the credentials'),
      'URL?': type('string').describe(
        'URL of the root of the REST API of the remote Orthanc peer, for instance `http://localhost:8042/`',
      ),
      'Username?': type('string').describe('Username for the credentials'),
    }).describe('')['~standard'],
  },
})

export const deletePeersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getPeersIdConfigurationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type('unknown').describe('Configuration of the peer')['~standard'] },
})

export const postPeersIdStoreHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Asynchronous?': type('boolean').describe(
        'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
      ),
      'Compress?': type('boolean').describe(
        'Whether to compress the DICOM instances using gzip before the actual sending',
      ),
      'Permissive?': type('boolean').describe(
        'If `true`, ignore errors during the individual steps of the job.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Resources?': type('string[]').describe(
        'List of the Orthanc identifiers of all the DICOM resources to be sent',
      ),
      'Synchronous?': type('boolean').describe(
        'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
      ),
      'Transcode?': type('string').describe(
        'Transcode to the provided DICOM transfer syntax before the actual sending',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const postPeersIdStoreStraightHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'ID?': type('string').describe(
        'Orthanc identifier of the DICOM instance in the remote Orthanc peer',
      ),
      'ParentPatient?': type('string').describe(
        'Orthanc identifier of the parent patient in the remote Orthanc peer',
      ),
      'ParentSeries?': type('string').describe(
        'Orthanc identifier of the parent series in the remote Orthanc peer',
      ),
      'ParentStudy?': type('string').describe(
        'Orthanc identifier of the parent study in the remote Orthanc peer',
      ),
      'Path?': type('string').describe('Path to the DICOM instance in the remote Orthanc server'),
      'Status?': type('string').describe('Status of the store operation'),
    }).describe('')['~standard'],
  },
})

export const getPeersIdSystemHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('System information about the peer')['~standard'],
  },
})

export const getPluginsHandler = defineHandler({
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing the identifiers of the installed plugins',
    )['~standard'],
  },
})

export const getPluginsExplorerJsHandler = defineHandler({})

export const getPluginsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('JSON object containing information about the plugin')[
      '~standard'
    ],
  },
})

export const getQueriesHandler = defineHandler({
  response: {
    '~standard': type('unknown').describe('JSON array containing the identifiers')['~standard'],
  },
})

export const getQueriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('JSON array containing the list of operations')[
      '~standard'
    ],
  },
})

export const deleteQueriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getQueriesIdAnswersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing the indices of the answers, or detailed information about the reported answers (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getQueriesIdAnswersIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string', index: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('JSON array containing the list of operations')[
      '~standard'
    ],
  },
})

export const getQueriesIdAnswersIndexContentHandler = defineHandler({
  param: { '~standard': type({ id: 'string', index: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('JSON object containing the DICOM tags of the answer')[
      '~standard'
    ],
  },
})

export const postQueriesIdAnswersIndexQueryInstancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', index: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Query?': type({}).describe(
        'Associative array containing the filter on the values of the DICOM tags',
      ),
      'Timeout?': type('number').describe(
        'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
      'Path?': type({}).describe('Root path to the query in the REST API'),
    }).describe('')['~standard'],
  },
})

export const postQueriesIdAnswersIndexQuerySeriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', index: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Query?': type({}).describe(
        'Associative array containing the filter on the values of the DICOM tags',
      ),
      'Timeout?': type('number').describe(
        'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
      'Path?': type({}).describe('Root path to the query in the REST API'),
    }).describe('')['~standard'],
  },
})

export const postQueriesIdAnswersIndexQueryStudiesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', index: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Query?': type({}).describe(
        'Associative array containing the filter on the values of the DICOM tags',
      ),
      'Timeout?': type('number').describe(
        'Timeout for the C-FIND command, in seconds (new in Orthanc 1.9.1)',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type({}).describe('Identifier of the query, to be used with `/queries/{id}`'),
      'Path?': type({}).describe('Root path to the query in the REST API'),
    }).describe('')['~standard'],
  },
})

export const postQueriesIdAnswersIndexRetrieveHandler = defineHandler({
  param: { '~standard': type({ id: 'string', index: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Asynchronous?': type('boolean').describe(
        'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
      ),
      'Full?': type('boolean').describe(
        'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
      ),
      'Permissive?': type('boolean').describe(
        'If `true`, ignore errors during the individual steps of the job.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Simplify?': type('boolean').describe(
        'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
      ),
      'Synchronous?': type('boolean').describe(
        'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
      ),
      'TargetAet?': type('string').describe(
        'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
      ),
      'Timeout?': type('number').describe('Timeout for the C-MOVE command, in seconds'),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const getQueriesIdLevelHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getQueriesIdModalityHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getQueriesIdQueryHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('unknown').describe('Content of the original query')['~standard'] },
})

export const postQueriesIdRetrieveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Asynchronous?': type('boolean').describe(
        'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
      ),
      'Full?': type('boolean').describe(
        'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
      ),
      'Permissive?': type('boolean').describe(
        'If `true`, ignore errors during the individual steps of the job.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Simplify?': type('boolean').describe(
        'If set to `true`, report the DICOM tags in human-readable format (using the symbolic name of the tags)',
      ),
      'Synchronous?': type('boolean').describe(
        'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
      ),
      'TargetAet?': type('string').describe(
        'AET of the target modality. By default, the AET of Orthanc is used, as defined in the `DicomAet` configuration option.',
      ),
      'Timeout?': type('number').describe('Timeout for the C-MOVE command, in seconds'),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const getSeriesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported series (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getSeriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the DICOM series')['~standard'],
  },
})

export const deleteSeriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postSeriesIdAnonymizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const getSeriesIdArchiveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'filename?': 'string', 'transcode?': 'string' })['~standard'] },
})

export const postSeriesIdArchiveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('Identifier of the job'),
      'Path?': type('string').describe('Path to access the job in the REST API'),
    }).describe(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    )['~standard'],
  },
})

export const getSeriesIdAttachmentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'full?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('JSON array containing the names of the attachments')[
      '~standard'
    ],
  },
})

export const getSeriesIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('List of the available operations')['~standard'],
  },
})

export const putSeriesIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('Empty JSON object in the case of a success')[
      '~standard'
    ],
  },
})

export const deleteSeriesIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const postSeriesIdAttachmentsNameCompressHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const getSeriesIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getSeriesIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getSeriesIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getSeriesIdAttachmentsNameDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getSeriesIdAttachmentsNameInfoHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON object containing the information about the attachment',
    )['~standard'],
  },
})

export const getSeriesIdAttachmentsNameIsCompressedHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getSeriesIdAttachmentsNameMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getSeriesIdAttachmentsNameSizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const postSeriesIdAttachmentsNameUncompressHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const postSeriesIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('On success, a valid JSON object is returned')[
      '~standard'
    ],
  },
})

export const getSeriesIdInstancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing information about the child DICOM instances',
    )['~standard'],
  },
})

export const getSeriesIdInstancesTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
    )['~standard'],
  },
})

export const getSeriesIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'extended?': 'string', 'filename?': 'string', 'transcode?': 'string' })[
      '~standard'
    ],
  },
})

export const postSeriesIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('Identifier of the job'),
      'Path?': type('string').describe('Path to access the job in the REST API'),
    }).describe(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    )['~standard'],
  },
})

export const getSeriesIdMetadataHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getSeriesIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const putSeriesIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const deleteSeriesIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const postSeriesIdModifyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const getSeriesIdModuleHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the DICOM series')['~standard'],
  },
})

export const getSeriesIdNumpyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'compress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rescale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getSeriesIdOrderedSlicesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Dicom?': type('string[]').describe('Ordered list of paths to DICOM instances'),
      'Slices?': type('string[]').describe(
        'Ordered list of paths to frames. It is recommended to use this field, as it is also valid in the case of multiframe images.',
      ),
      'SlicesShort?': type(type({}))
        .array()
        .describe('Same information as the `Slices` field, but in a compact form'),
      'Type?': type('string').describe(
        'Can be `Volume` (for 3D volumes) or `Sequence` (notably for cine images)',
      ),
    }).describe('')['~standard'],
  },
})

export const getSeriesIdPatientHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the parent DICOM patient')[
      '~standard'
    ],
  },
})

export const postSeriesIdReconstructHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ReconstructFiles?': type('boolean').describe(
        "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
      ),
    }).describe('')['~standard'],
  },
})

export const getSeriesIdSharedTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('JSON object containing the values of the DICOM tags')[
      '~standard'
    ],
  },
})

export const getSeriesIdStatisticsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'CountInstances?': type('number').describe('Number of child instances within this series'),
      'DicomDiskSize?': type('string').describe(
        'Size on the disk of the DICOM instances associated with the series, expressed in bytes',
      ),
      'DicomDiskSizeMB?': type('number').describe(
        'Size on the disk of the DICOM instances associated with the series, expressed in megabytes (MB)',
      ),
      'DicomUncompressedSize?': type('string').describe(
        'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in bytes',
      ),
      'DicomUncompressedSizeMB?': type('number').describe(
        'Size on the disk of the uncompressed DICOM instances associated with the series, expressed in megabytes (MB)',
      ),
      'DiskSize?': type('string').describe(
        'Size of the series on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
      ),
      'DiskSizeMB?': type('number').describe(
        'Size of the series on the disk, expressed in megabytes (MB)',
      ),
      'UncompressedSize?': type('string').describe(
        'Size of the series after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
      ),
      'UncompressedSizeMB?': type('number').describe(
        'Size of the series after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
      ),
    }).describe('')['~standard'],
  },
})

export const getSeriesIdStudyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the parent DICOM study')['~standard'],
  },
})

export const getStatisticsHandler = defineHandler({
  response: {
    '~standard': type({
      'CountInstances?': type('number').describe('Number of DICOM instances stored in Orthanc'),
      'CountPatients?': type('number').describe('Number of patients stored in Orthanc'),
      'CountSeries?': type('number').describe('Number of DICOM series stored in Orthanc'),
      'CountStudies?': type('number').describe('Number of DICOM studies stored in Orthanc'),
      'TotalDiskSize?': type('string').describe('Size of the storage area (in bytes)'),
      'TotalDiskSizeMB?': type('number').describe('Size of the storage area (in megabytes)'),
      'TotalUncompressedSize?': type('string').describe(
        'Total size of all the files once uncompressed (in bytes). This corresponds to `TotalDiskSize` if no compression is enabled, cf. `StorageCompression` configuration option',
      ),
      'TotalUncompressedSizeMB?': type('number').describe(
        'Total size of all the files once uncompressed (in megabytes)',
      ),
    }).describe('')['~standard'],
  },
})

export const getStorageCommitmentIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Failures?': type(type({}))
        .array()
        .describe(
          'List of failures that have been encountered during the storage commitment request',
        ),
      'RemoteAET?': type('string').describe('AET of the remote DICOM modality'),
      'Status?': type('string').describe(
        'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
      ),
      'Success?': type(type({}))
        .array()
        .describe(
          'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
        ),
    }).describe('')['~standard'],
  },
})

export const postStorageCommitmentIdRemoveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getStudiesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported studies (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getStudiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the DICOM study')['~standard'],
  },
})

export const deleteStudiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postStudiesIdAnonymizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const getStudiesIdArchiveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'filename?': 'string', 'transcode?': 'string' })['~standard'] },
})

export const postStudiesIdArchiveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('Identifier of the job'),
      'Path?': type('string').describe('Path to access the job in the REST API'),
    }).describe(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    )['~standard'],
  },
})

export const getStudiesIdAttachmentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'full?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('JSON array containing the names of the attachments')[
      '~standard'
    ],
  },
})

export const getStudiesIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('List of the available operations')['~standard'],
  },
})

export const putStudiesIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('Empty JSON object in the case of a success')[
      '~standard'
    ],
  },
})

export const deleteStudiesIdAttachmentsNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const postStudiesIdAttachmentsNameCompressHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const getStudiesIdAttachmentsNameCompressedDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getStudiesIdAttachmentsNameCompressedMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getStudiesIdAttachmentsNameCompressedSizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getStudiesIdAttachmentsNameDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getStudiesIdAttachmentsNameInfoHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON object containing the information about the attachment',
    )['~standard'],
  },
})

export const getStudiesIdAttachmentsNameIsCompressedHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getStudiesIdAttachmentsNameMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const getStudiesIdAttachmentsNameSizeHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const postStudiesIdAttachmentsNameUncompressHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
})

export const postStudiesIdAttachmentsNameVerifyMd5Handler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe('On success, a valid JSON object is returned')[
      '~standard'
    ],
  },
})

export const getStudiesIdInstancesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing information about the child DICOM instances',
    )['~standard'],
  },
})

export const getStudiesIdInstancesTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
    )['~standard'],
  },
})

export const getStudiesIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'extended?': 'string', 'filename?': 'string', 'transcode?': 'string' })[
      '~standard'
    ],
  },
})

export const postStudiesIdMediaHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('Identifier of the job'),
      'Path?': type('string').describe('Path to access the job in the REST API'),
    }).describe(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    )['~standard'],
  },
})

export const postStudiesIdMergeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Asynchronous?': type('boolean').describe(
        'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
      ),
      'KeepSource?': type('boolean').describe(
        'If set to `true`, instructs Orthanc to keep a copy of the original resources in their source study. By default, the original resources are deleted from Orthanc.',
      ),
      'Permissive?': type('boolean').describe(
        'If `true`, ignore errors during the individual steps of the job.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Resources?': type('string[]').describe(
        'The list of DICOM resources (studies, series, and/or instances) to be merged into the study of interest (mandatory option)',
      ),
      'Synchronous?': type('boolean').describe(
        'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const getStudiesIdMetadataHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
    )['~standard'],
  },
})

export const getStudiesIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
})

export const putStudiesIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const deleteStudiesIdMetadataNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', name: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-match?': 'string' })['~standard'] },
})

export const postStudiesIdModifyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const getStudiesIdModuleHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the DICOM study')['~standard'],
  },
})

export const getStudiesIdModulePatientHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore-length?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the DICOM study')['~standard'],
  },
})

export const getStudiesIdPatientHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('Information about the parent DICOM patient')[
      '~standard'
    ],
  },
})

export const postStudiesIdReconstructHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ReconstructFiles?': type('boolean').describe(
        "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
      ),
    }).describe('')['~standard'],
  },
})

export const getStudiesIdSeriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestedTags?': 'string',
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing information about the child DICOM series',
    )['~standard'],
  },
})

export const getStudiesIdSharedTagsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'short?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'simplify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe('JSON object containing the values of the DICOM tags')[
      '~standard'
    ],
  },
})

export const postStudiesIdSplitHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'Asynchronous?': type('boolean').describe(
        'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
      ),
      'Instances?': type('string[]').describe(
        'The list of instances to be separated from the parent study. These instances must all be children of the same source study, that is specified in the URI.',
      ),
      'KeepSource?': type('boolean').describe(
        'If set to `true`, instructs Orthanc to keep a copy of the original series/instances in the source study. By default, the original series/instances are deleted from Orthanc.',
      ),
      'Permissive?': type('boolean').describe(
        'If `true`, ignore errors during the individual steps of the job.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Remove?': type('string[]').describe(
        'List of tags that must be removed in the new study (from the same modules as in the `Replace` option)',
      ),
      'Replace?': type({}).describe(
        'Associative array to change the value of some DICOM tags in the new study. These tags must be part of the "Patient Module Attributes" or the "General Study Module Attributes", as specified by the DICOM 2011 standard in Tables C.7-1 and C.7-3.',
      ),
      'Series?': type('string[]').describe(
        'The list of series to be separated from the parent study. These series must all be children of the same source study, that is specified in the URI.',
      ),
      'Synchronous?': type('boolean').describe(
        'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('')['~standard'],
  },
})

export const getStudiesIdStatisticsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'CountInstances?': type('number').describe('Number of child instances within this study'),
      'CountSeries?': type('number').describe('Number of child series within this study'),
      'DicomDiskSize?': type('string').describe(
        'Size on the disk of the DICOM instances associated with the study, expressed in bytes',
      ),
      'DicomDiskSizeMB?': type('number').describe(
        'Size on the disk of the DICOM instances associated with the study, expressed in megabytes (MB)',
      ),
      'DicomUncompressedSize?': type('string').describe(
        'Size on the disk of the uncompressed DICOM instances associated with the study, expressed in bytes',
      ),
      'DicomUncompressedSizeMB?': type('number').describe(
        'Size on the disk of the uncompressed DICOM instances associated with the study, expressed in megabytes (MB)',
      ),
      'DiskSize?': type('string').describe(
        'Size of the study on the disk in bytes, expressed as a string for 64bit compatibility with JSON',
      ),
      'DiskSizeMB?': type('number').describe(
        'Size of the study on the disk, expressed in megabytes (MB)',
      ),
      'UncompressedSize?': type('string').describe(
        'Size of the study after decompression in bytes, expressed as a string for 64bit compatibility with JSON',
      ),
      'UncompressedSizeMB?': type('number').describe(
        'Size of the study after decompression, expressed in megabytes (MB). This is different from `DiskSizeMB` iff `StorageCompression` is `true`.',
      ),
    }).describe('')['~standard'],
  },
})

export const getSystemHandler = defineHandler({
  response: {
    '~standard': type({
      'ApiVersion?': type('number').describe('Version of the REST API'),
      'CheckRevisions?': type('boolean').describe(
        'Whether Orthanc handle revisions of metadata and attachments to deal with multiple writers (new in Orthanc 1.9.2)',
      ),
      'DatabaseBackendPlugin?': type('string').describe(
        'Information about the installed database index plugin (`null` if no such plugin is installed)',
      ),
      'DatabaseServerIdentifier?': type('string').describe(
        'ID of the server in the database (when running multiple Orthanc on the same DB)',
      ),
      'DatabaseVersion?': type('number').describe(
        'Version of the database: https://book.orthanc-server.com/developers/db-versioning.html',
      ),
      'DicomAet?': type('string').describe('The DICOM AET of Orthanc'),
      'DicomPort?': type('number').describe('The port to the DICOM server of Orthanc'),
      'HttpPort?': type('number').describe('The port to the HTTP server of Orthanc'),
      'IngestTranscoding?': type('string').describe(
        'Whether instances are transcoded when ingested into Orthanc (`` if no transcoding is performed) (new in Orthanc 1.11.0)',
      ),
      'IsHttpServerSecure?': type('boolean').describe(
        'Whether the REST API is properly secured (assuming no reverse proxy is in use): https://book.orthanc-server.com/faq/security.html#securing-the-http-server',
      ),
      'MainDicomTags?': type({}).describe(
        'The list of MainDicomTags saved in DB for each resource level (new in Orthanc 1.11.0)',
      ),
      'MaximumStorageMode?': type('string').describe(
        'The configured MaximumStorageMode (new in Orthanc 1.11.3)',
      ),
      'MaximumStorageSize?': type('number').describe(
        'The configured MaximumStorageSize in MB (new in Orthanc 1.11.3)',
      ),
      'Name?': type('string').describe(
        'The name of the Orthanc server, cf. the `Name` configuration option',
      ),
      'OverwriteInstances?': type('boolean').describe(
        'Whether instances are overwritten when re-ingested (new in Orthanc 1.11.0)',
      ),
      'PluginsEnabled?': type('boolean').describe(
        'Whether Orthanc was built with support for plugins',
      ),
      'StorageAreaPlugin?': type('string').describe(
        'Information about the installed storage area plugin (`null` if no such plugin is installed)',
      ),
      'StorageCompression?': type('boolean').describe(
        'Whether storage compression is enabled (new in Orthanc 1.11.0)',
      ),
      'Version?': type('string').describe('Version of Orthanc'),
    }).describe('')['~standard'],
  },
})

export const getToolsHandler = defineHandler({
  response: {
    '~standard': type('unknown').describe('List of the available operations')['~standard'],
  },
})

export const getToolsAcceptedTransferSyntaxesHandler = defineHandler({
  response: {
    '~standard': type('unknown').describe('JSON array containing the transfer syntax UIDs')[
      '~standard'
    ],
  },
})

export const putToolsAcceptedTransferSyntaxesHandler = defineHandler({
  json: {
    '~standard': type('unknown').describe(
      'JSON array containing a list of transfer syntax UIDs to be accepted. Wildcards `?` and `*` are accepted.',
    )['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing the now-accepted transfer syntax UIDs',
    )['~standard'],
  },
})

export const postToolsBulkAnonymizeHandler = defineHandler({
  json: {
    '~standard': type({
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
      'Resources?': type('string[]').describe(
        'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
      ),
      'Synchronous?': type('boolean').describe(
        'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
      ),
      'Transcode?': type('string').describe(
        'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('The list of all the resources that have been created by this anonymization')[
      '~standard'
    ],
  },
})

export const postToolsBulkContentHandler = defineHandler({
  json: {
    '~standard': type({
      'Full?': type('boolean').describe(
        'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
      ),
      'Level?': type('string').describe(
        'This optional argument specifies the level of interest (can be `Patient`, `Study`, `Series` or `Instance`). Orthanc will loop over the items inside `Resources`, and explore upward or downward in the DICOM hierarchy in order to find the level of interest.',
      ),
      'Metadata?': type('boolean').describe(
        'If set to `true` (default value), the metadata associated with the resources will also be retrieved.',
      ),
      'Resources?': type('string[]').describe(
        'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
      ),
      'Short?': type('boolean').describe(
        'If set to `true`, report the DICOM tags in hexadecimal format',
      ),
    }).describe('')['~standard'],
  },
})

export const postToolsBulkDeleteHandler = defineHandler({
  json: {
    '~standard': type({
      'Resources?': type('string[]').describe(
        'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
      ),
    }).describe('')['~standard'],
  },
})

export const postToolsBulkModifyHandler = defineHandler({
  json: {
    '~standard': type({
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
      'Level?': type('string').describe(
        'Level of the modification (`Patient`, `Study`, `Series` or `Instance`). If absent, the level defaults to `Instance`, but is set to `Patient` if `PatientID` is modified, to `Study` if `StudyInstanceUID` is modified, or to `Series` if `SeriesInstancesUID` is modified. (new in Orthanc 1.9.7)',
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
      'Resources?': type('string[]').describe(
        'List of the Orthanc identifiers of the patients/studies/series/instances of interest.',
      ),
      'Synchronous?': type('boolean').describe(
        'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
      ),
      'Transcode?': type('string').describe(
        'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
      'Path?': type('string').describe(
        'In asynchronous mode, path to access the job in the REST API',
      ),
    }).describe('The list of all the resources that have been altered by this modification')[
      '~standard'
    ],
  },
})

export const postToolsCreateArchiveHandler = defineHandler({
  json: {
    '~standard': type({
      'Asynchronous?': type('boolean').describe(
        'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Resources?': type('string[]').describe('The list of Orthanc identifiers of interest.'),
      'Synchronous?': type('boolean').describe(
        'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
      ),
      'Transcode?': type('string').describe(
        'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('Identifier of the job'),
      'Path?': type('string').describe('Path to access the job in the REST API'),
    }).describe(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    )['~standard'],
  },
})

export const postToolsCreateDicomHandler = defineHandler({
  json: {
    '~standard': type({
      'Content?': type('string').describe(
        'This field can be used to embed an image (pixel data) or a PDF inside the created DICOM instance. The PNG image, the JPEG image or the PDF file must be provided using their [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme). This field can possibly contain a JSON array, in which case a DICOM series is created containing one DICOM instance for each item in the `Content` field.',
      ),
      'Force?': type('boolean').describe(
        'Avoid the consistency checks for the DICOM tags that enforce the DICOM model of the real-world. You can notably use this flag if you need to manually set the tags `StudyInstanceUID`, `SeriesInstanceUID`, or `SOPInstanceUID`. Be careful with this feature.',
      ),
      'InterpretBinaryTags?': type('boolean').describe(
        'If some value in the `Tags` associative array is formatted according to some [data URI scheme encoding](https://en.wikipedia.org/wiki/Data_URI_scheme), whether this value is decoded to a binary value or kept as such (`true` by default)',
      ),
      'Parent?': type('string').describe(
        'If present, the newly created instance will be attached to the parent DICOM resource whose Orthanc identifier is contained in this field. The DICOM tags of the parent modules in the DICOM hierarchy will be automatically copied to the newly created instance.',
      ),
      'PrivateCreator?': type('string').describe(
        'The private creator to be used for private tags in `Tags`',
      ),
      'Tags?': type({}).describe(
        'Associative array containing the tags of the new instance to be created',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('Orthanc identifier of the newly created instance'),
      'Path?': type('string').describe('Path to access the instance in the REST API'),
    }).describe('')['~standard'],
  },
})

export const postToolsCreateMediaHandler = defineHandler({
  json: {
    '~standard': type({
      'Asynchronous?': type('boolean').describe(
        'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
      ),
      'Extended?': type('boolean').describe(
        'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Resources?': type('string[]').describe('The list of Orthanc identifiers of interest.'),
      'Synchronous?': type('boolean').describe(
        'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
      ),
      'Transcode?': type('string').describe(
        'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('Identifier of the job'),
      'Path?': type('string').describe('Path to access the job in the REST API'),
    }).describe(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    )['~standard'],
  },
})

export const postToolsCreateMediaExtendedHandler = defineHandler({
  json: {
    '~standard': type({
      'Asynchronous?': type('boolean').describe(
        'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
      ),
      'Extended?': type('boolean').describe(
        'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `true`.',
      ),
      'Priority?': type('number').describe(
        'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
      ),
      'Resources?': type('string[]').describe('The list of Orthanc identifiers of interest.'),
      'Synchronous?': type('boolean').describe(
        'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
      ),
      'Transcode?': type('string').describe(
        'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type({
      'ID?': type('string').describe('Identifier of the job'),
      'Path?': type('string').describe('Path to access the job in the REST API'),
    }).describe(
      'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
    )['~standard'],
  },
})

export const getToolsDefaultEncodingHandler = defineHandler({})

export const putToolsDefaultEncodingHandler = defineHandler({})

export const getToolsDicomConformanceHandler = defineHandler({})

export const postToolsDicomEchoHandler = defineHandler({
  json: {
    '~standard': type({
      'AET?': type('string').describe('AET of the remote DICOM modality'),
      'CheckFind?': type('boolean').describe(
        'Issue a dummy C-FIND command after the C-GET SCU, in order to check whether the remote modality knows about Orthanc. This field defaults to the value of the `DicomEchoChecksFind` configuration option. New in Orthanc 1.8.1.',
      ),
      'Host?': type('string').describe(
        'Host address of the remote DICOM modality (typically, an IP address)',
      ),
      'Manufacturer?': type('string').describe(
        'Manufacturer of the remote DICOM modality (check configuration option `DicomModalities` for possible values',
      ),
      'Port?': type('number').describe('TCP port of the remote DICOM modality'),
      'Timeout?': type('number').describe('Timeout for the C-ECHO command, in seconds'),
      'UseDicomTls?': type('boolean').describe(
        'Whether to use DICOM TLS in the SCU connection initiated by Orthanc (new in Orthanc 1.9.0)',
      ),
    }).describe('')['~standard'],
  },
})

export const postToolsExecuteScriptHandler = defineHandler({})

export const postToolsFindHandler = defineHandler({
  json: {
    '~standard': type({
      'CaseSensitive?': type('boolean').describe(
        'Enable case-sensitive search for PN value representations (defaults to configuration option `CaseSensitivePN`)',
      ),
      'Expand?': type('boolean').describe(
        'Also retrieve the content of the matching resources, not only their Orthanc identifiers',
      ),
      'Full?': type('boolean').describe(
        'If set to `true`, report the DICOM tags in full format (tags indexed by their hexadecimal format, associated with their symbolic name and their value)',
      ),
      'Level?': type('string').describe(
        'Level of the query (`Patient`, `Study`, `Series` or `Instance`)',
      ),
      'Limit?': type('number').describe('Limit the number of reported resources'),
      'Query?': type({}).describe(
        'Associative array containing the filter on the values of the DICOM tags',
      ),
      'RequestedTags?': type('string[]').describe(
        'A list of DICOM tags to include in the response (applicable only if "Expand" is set to true).  The tags requested tags are returned in the \'RequestedTags\' field in the response.  Note that, if you are requesting tags that are not listed in the Main Dicom Tags stored in DB, building the response might be slow since Orthanc will need to access the DICOM files.  If not specified, Orthanc will return all Main Dicom Tags to keep backward compatibility with Orthanc prior to 1.11.0.',
      ),
      'Short?': type('boolean').describe(
        'If set to `true`, report the DICOM tags in hexadecimal format',
      ),
      'Since?': type('number').describe(
        'Show only the resources since the provided index (in conjunction with `Limit`)',
      ),
    }).describe('')['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing either the Orthanc identifiers, or detailed information about the reported resources (if `Expand` argument is `true`)',
    )['~standard'],
  },
})

export const getToolsGenerateUidHandler = defineHandler({
  query: { '~standard': type({ level: 'string' })['~standard'] },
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
  response: {
    '~standard': type('unknown').describe(
      'JSON array containing a list of matching Orthanc resources, each item in the list corresponding to a JSON object with the fields `Type`, `ID` and `Path` identifying one DICOM resource that is stored by Orthanc',
    )['~standard'],
  },
})

export const getToolsMetricsHandler = defineHandler({})

export const putToolsMetricsHandler = defineHandler({})

export const getToolsMetricsPrometheusHandler = defineHandler({})

export const getToolsNowHandler = defineHandler({})

export const getToolsNowLocalHandler = defineHandler({})

export const postToolsReconstructHandler = defineHandler({
  json: {
    '~standard': type({
      'ReconstructFiles?': type('boolean').describe(
        "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
      ),
    }).describe('')['~standard'],
  },
})

export const postToolsResetHandler = defineHandler({})

export const postToolsShutdownHandler = defineHandler({})

export const getToolsUnknownSopClassAcceptedHandler = defineHandler({})

export const putToolsUnknownSopClassAcceptedHandler = defineHandler({})
