import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const patientsRouter = t.router({
  getPatients: t.procedure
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
        'JSON array containing either the Orthanc identifiers, or detailed information about the reported patients (if `expand` argument is provided)',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsId: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(type('unknown').describe('Information about the DICOM patient'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePatientsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPatientsIdAnonymize: t.procedure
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
  getPatientsIdArchive: t.procedure
    .input(type({ 'filename?': 'string', 'transcode?': 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdArchive: t.procedure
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
  getPatientsIdAttachments: t.procedure
    .input(type({ 'full?': 'string', id: 'string' }))
    .output(type('unknown').describe('JSON array containing the names of the attachments'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('List of the available operations'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPatientsIdAttachmentsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('Empty JSON object in the case of a success'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePatientsIdAttachmentsName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdAttachmentsNameCompress: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameCompressedData: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameCompressedMd5: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameCompressedSize: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameData: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameInfo: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('JSON object containing the information about the attachment'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameIsCompressed: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameMd5: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdAttachmentsNameSize: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdAttachmentsNameUncompress: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdAttachmentsNameVerifyMd5: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .output(type('unknown').describe('On success, a valid JSON object is returned'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdInstances: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(
      type('unknown').describe('JSON array containing information about the child DICOM instances'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdInstancesTags: t.procedure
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
  getPatientsIdMedia: t.procedure
    .input(
      type({ 'extended?': 'string', 'filename?': 'string', 'transcode?': 'string', id: 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdMedia: t.procedure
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
  getPatientsIdMetadata: t.procedure
    .input(type({ 'expand?': 'string', id: 'string' }))
    .output(
      type('unknown').describe(
        'JSON array containing the names of the available metadata, or JSON associative array mapping metadata to their values (if `expand` argument is provided)',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdMetadataName: t.procedure.input(type({ id: 'string', name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPatientsIdMetadataName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePatientsIdMetadataName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPatientsIdModify: t.procedure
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
  getPatientsIdModule: t.procedure
    .input(
      type({
        'ignore-length?': 'string[]',
        'short?': 'boolean',
        'simplify?': 'boolean',
        id: 'string',
      }),
    )
    .output(type('unknown').describe('Information about the DICOM patient'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdProtected: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPatientsIdProtected: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPatientsIdReconstruct: t.procedure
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
  getPatientsIdSeries: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(
      type('unknown').describe('JSON array containing information about the child DICOM series'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdSharedTags: t.procedure
    .input(type({ 'short?': 'boolean', 'simplify?': 'boolean', id: 'string' }))
    .output(type('unknown').describe('JSON object containing the values of the DICOM tags'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdStatistics: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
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
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPatientsIdStudies: t.procedure
    .input(
      type({ 'full?': 'boolean', 'requestedTags?': 'string', 'short?': 'boolean', id: 'string' }),
    )
    .output(
      type('unknown').describe('JSON array containing information about the child DICOM studies'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
