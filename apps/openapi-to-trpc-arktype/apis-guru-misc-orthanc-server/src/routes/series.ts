import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const seriesRouter = t.router({
  getSeries: t.procedure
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
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported series (if `expand` argument is provided)',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesId: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(type('unknown').describe('Information about the DICOM series'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSeriesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSeriesIdAnonymize: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdArchive: t.procedure
    .input(type({ 'filename?': 'string', 'transcode?': 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdArchive: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachments: t.procedure
    .input(type({ 'full?': 'string', id: 'string' }))
    .output(type('unknown').describe('JSON array containing the names of the attachments'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('List of the available operations'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSeriesIdAttachmentsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('Empty JSON object in the case of a success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSeriesIdAttachmentsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdAttachmentsNameCompress: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameCompressedData: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameCompressedMd5: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameCompressedSize: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameData: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameInfo: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('JSON object containing the information about the attachment'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameIsCompressed: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameMd5: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdAttachmentsNameSize: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdAttachmentsNameUncompress: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdAttachmentsNameVerifyMd5: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('On success, a valid JSON object is returned'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdInstances: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(
      type('unknown').describe('JSON array containing information about the child DICOM instances'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdInstancesTags: t.procedure
    .input(
      type({
        'ignore-length?': 'string[]',
        'short?': 'boolean',
        'simplify?': 'boolean',
        id: 'string',
      }),
    )
    .output(
      type('unknown').describe(
        'JSON object associating the Orthanc identifiers of the instances, with the values of their DICOM tags',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdMedia: t.procedure
    .input(
      type({ 'extended?': 'string', 'filename?': 'string', 'transcode?': 'string', id: 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdMedia: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('Identifier of the job'),
        'Path?': type('string').describe('Path to access the job in the REST API'),
      }).describe(
        'In asynchronous mode, information about the job that has been submitted to generate the archive: https://book.orthanc-server.com/users/advanced-rest.html#jobs',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdMetadata: t.procedure
    .input(type({ 'expand?': 'string', id: 'string' }))
    .output(
      type('unknown').describe(
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdMetadataName: t.procedure.input(type({ id: 'string', name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSeriesIdMetadataName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSeriesIdMetadataName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdModify: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .output(
      type({
        'ID?': type('string').describe('In asynchronous mode, identifier of the job'),
        'Path?': type('string').describe(
          'In asynchronous mode, path to access the job in the REST API',
        ),
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdModule: t.procedure
    .input(
      type({
        'ignore-length?': 'string[]',
        'short?': 'boolean',
        'simplify?': 'boolean',
        id: 'string',
      }),
    )
    .output(type('unknown').describe('Information about the DICOM series'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdNumpy: t.procedure
    .input(type({ 'compress?': 'boolean', 'rescale?': 'boolean', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdOrderedSlices: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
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
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdPatient: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(type('unknown').describe('Information about the parent DICOM patient'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSeriesIdReconstruct: t.procedure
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
  getSeriesIdSharedTags: t.procedure
    .input(type({ 'short?': 'boolean', 'simplify?': 'boolean', id: 'string' }))
    .output(type('unknown').describe('JSON object containing the values of the DICOM tags'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdStatistics: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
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
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesIdStudy: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(type('unknown').describe('Information about the parent DICOM study'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
