import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const instancesRouter = t.router({
  getInstances: t.procedure
    .input(
      type({
        'expand?': 'string',
        'full?': 'boolean',
        'limit?': 'number',
        'requestedTags?': 'string',
        'short?': 'boolean',
        'since?': 'number',
      }),
    )
    .output(
      type('unknown').describe(
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported instances (if `expand` argument is provided)',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstances: t.procedure
    .output(
      type({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesId: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(type('unknown').describe('Information about the DICOM instance'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInstancesIdAnonymize: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachments: t.procedure
    .input(type({ 'full?': 'string', id: 'string' }))
    .output(type('unknown').describe('JSON array containing the names of the attachments'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('List of the available operations'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstancesIdAttachmentsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('Empty JSON object in the case of a success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesIdAttachmentsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdAttachmentsNameCompress: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameCompressedData: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameCompressedMd5: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameCompressedSize: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameData: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameInfo: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('JSON object containing the information about the attachment'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameIsCompressed: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameMd5: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdAttachmentsNameSize: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdAttachmentsNameUncompress: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdAttachmentsNameVerifyMd5: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('On success, a valid JSON object is returned'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdContent: t.procedure.input(type({ '...': 'string', id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInstancesIdExport: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInstancesIdFile: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('The DICOM instance, in DICOMweb JSON format'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFrames: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('The list of the indices of the available frames'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrame: t.procedure
    .input(type({ frame: 'string', id: 'string' }))
    .output(type('unknown').describe('List of the available operations'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameImageInt16: t.procedure
    .input(
      type({
        'quality?': 'number',
        'returnUnsupportedImage?': 'boolean',
        frame: 'number',
        id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameImageUint16: t.procedure
    .input(
      type({
        'quality?': 'number',
        'returnUnsupportedImage?': 'boolean',
        frame: 'number',
        id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameImageUint8: t.procedure
    .input(
      type({
        'quality?': 'number',
        'returnUnsupportedImage?': 'boolean',
        frame: 'number',
        id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameMatlab: t.procedure
    .input(type({ frame: 'number', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameNumpy: t.procedure
    .input(type({ 'compress?': 'boolean', 'rescale?': 'boolean', frame: 'number', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFramePreview: t.procedure
    .input(
      type({
        'quality?': 'number',
        'returnUnsupportedImage?': 'boolean',
        frame: 'number',
        id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameRaw: t.procedure
    .input(type({ frame: 'number', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameRawGz: t.procedure
    .input(type({ frame: 'number', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdFramesFrameRendered: t.procedure
    .input(
      type({
        'height?': 'number',
        'quality?': 'number',
        'returnUnsupportedImage?': 'boolean',
        'smooth?': 'boolean',
        'width?': 'number',
        'window-center?': 'number',
        'window-width?': 'number',
        frame: 'number',
        id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdHeader: t.procedure
    .input(type({ 'short?': 'boolean', 'simplify?': 'boolean', id: 'string' }))
    .output(
      type('unknown').describe('JSON object containing the DICOM tags and their associated value'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdImageInt16: t.procedure
    .input(type({ 'quality?': 'number', 'returnUnsupportedImage?': 'boolean', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdImageUint16: t.procedure
    .input(type({ 'quality?': 'number', 'returnUnsupportedImage?': 'boolean', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdImageUint8: t.procedure
    .input(type({ 'quality?': 'number', 'returnUnsupportedImage?': 'boolean', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdMatlab: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInstancesIdMetadata: t.procedure
    .input(type({ 'expand?': 'string', id: 'string' }))
    .output(
      type('unknown').describe(
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdMetadataName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstancesIdMetadataName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancesIdMetadataName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdModify: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdModule: t.procedure
    .input(
      type({
        'ignore-length?': 'string[]',
        'short?': 'boolean',
        'simplify?': 'boolean',
        id: 'string',
      }),
    )
    .output(type('unknown').describe('Information about the DICOM instance'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdNumpy: t.procedure
    .input(type({ 'compress?': 'boolean', 'rescale?': 'boolean', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdPatient: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(type('unknown').describe('Information about the parent DICOM patient'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdPdf: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInstancesIdPreview: t.procedure
    .input(type({ 'quality?': 'number', 'returnUnsupportedImage?': 'boolean', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancesIdReconstruct: t.procedure
    .input(
      type({
        id: 'string',
        'ReconstructFiles?': type('boolean').describe(
          "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdRendered: t.procedure
    .input(
      type({
        'height?': 'number',
        'quality?': 'number',
        'returnUnsupportedImage?': 'boolean',
        'smooth?': 'boolean',
        'width?': 'number',
        'window-center?': 'number',
        'window-width?': 'number',
        id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdSeries: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(type('unknown').describe('Information about the parent DICOM series'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdSimplifiedTags: t.procedure
    .input(type({ 'ignore-length?': 'string[]', id: 'string' }))
    .output(
      type('unknown').describe('JSON object containing the DICOM tags and their associated value'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdStatistics: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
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
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdStudy: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(type('unknown').describe('Information about the parent DICOM study'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancesIdTags: t.procedure
    .input(
      type({
        'ignore-length?': 'string[]',
        'short?': 'boolean',
        'simplify?': 'boolean',
        id: 'string',
      }),
    )
    .output(
      type('unknown').describe('JSON object containing the DICOM tags and their associated value'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
