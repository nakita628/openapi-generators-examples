import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const studiesHandler = new Hono()
  .get(
    '/studies',
    sValidator(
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
    '/studies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
  .delete('/studies/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/studies/:id/anonymize',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    '/studies/:id/archive',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'filename?': 'string', 'transcode?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/archive',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    '/studies/:id/attachments',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'full?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/studies/:id/attachments/:name',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/studies/:id/attachments/:name',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/attachments/:name/compress',
    sValidator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/compressed-data',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/compressed-md5',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/compressed-size',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/data',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/info',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/is-compressed',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/md5',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/size',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/attachments/:name/uncompress',
    sValidator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/attachments/:name/verify-md5',
    sValidator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/instances',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    '/studies/:id/instances-tags',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    '/studies/:id/media',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({ 'extended?': 'string', 'filename?': 'string', 'transcode?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/media',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
  .post(
    '/studies/:id/merge',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/metadata',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/metadata/:name',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/studies/:id/metadata/:name',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/studies/:id/metadata/:name',
    sValidator('param', type({ id: 'string', name: 'string' })),
    sValidator('header', type({ 'if-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/modify',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    '/studies/:id/module',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    '/studies/:id/module-patient',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    '/studies/:id/patient',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
  .post(
    '/studies/:id/reconstruct',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    '/studies/:id/series',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    '/studies/:id/shared-tags',
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
  .post(
    '/studies/:id/split',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/studies/:id/statistics', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
