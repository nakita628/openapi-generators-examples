import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const studiesHandler = new Hono()
  .get(
    '/studies',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/studies/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/studies/:id/anonymize',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/archive',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ filename: v.string(), transcode: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/archive',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ full: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/studies/:id/attachments/:name',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/studies/:id/attachments/:name',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/attachments/:name/compress',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/compressed-data',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/compressed-md5',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/compressed-size',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/data',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/info',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/is-compressed',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/md5',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/attachments/:name/size',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/attachments/:name/uncompress',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/attachments/:name/verify-md5',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/instances',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/instances-tags',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/media',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ extended: v.string(), filename: v.string(), transcode: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/media',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/merge',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/metadata',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/metadata/:name',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/studies/:id/metadata/:name',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/studies/:id/metadata/:name',
    sValidator('param', v.object({ id: v.string(), name: v.string() })),
    sValidator('header', v.partial(v.object({ 'if-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/modify',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
              v.description(
                'Remove the private tags from the DICOM instances (defaults to `false`)',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/module',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/module-patient',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/patient',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/reconstruct',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/series',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/studies/:id/shared-tags',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/studies/:id/split',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/studies/:id/statistics', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
