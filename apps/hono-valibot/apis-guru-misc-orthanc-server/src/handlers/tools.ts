import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const toolsHandler = new Hono()
  .get('/tools', (c) => { throw new Error('Not implemented') })
  .get('/tools/accepted-transfer-syntaxes', (c) => { throw new Error('Not implemented') })
  .put(
    '/tools/accepted-transfer-syntaxes',
    sValidator(
      'json',
      v.pipe(
        v.any(),
        v.description(
          'JSON array containing a list of transfer syntax UIDs to be accepted. Wildcards `?` and `*` are accepted.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/bulk-anonymize',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/bulk-content',
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/bulk-delete',
    sValidator(
      'json',
      v.pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/bulk-modify',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/create-archive',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/create-dicom',
    sValidator(
      'json',
      v.pipe(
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
              v.description(
                'Associative array containing the tags of the new instance to be created',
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
    '/tools/create-media',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tools/create-media-extended',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tools/default-encoding', (c) => { throw new Error('Not implemented') })
  .put('/tools/default-encoding', (c) => { throw new Error('Not implemented') })
  .get('/tools/dicom-conformance', (c) => { throw new Error('Not implemented') })
  .post(
    '/tools/dicom-echo',
    sValidator(
      'json',
      v.pipe(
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
            Timeout: v.pipe(
              v.number(),
              v.description('Timeout for the C-ECHO command, in seconds'),
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tools/execute-script', (c) => { throw new Error('Not implemented') })
  .post(
    '/tools/find',
    sValidator(
      'json',
      v.pipe(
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
              v.description(
                'Associative array containing the filter on the values of the DICOM tags',
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tools/generate-uid', sValidator('query', v.object({ level: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/tools/invalidate-tags', (c) => { throw new Error('Not implemented') })
  .get('/tools/log-level', (c) => { throw new Error('Not implemented') })
  .put('/tools/log-level', (c) => { throw new Error('Not implemented') })
  .get('/tools/log-level-dicom', (c) => { throw new Error('Not implemented') })
  .put('/tools/log-level-dicom', (c) => { throw new Error('Not implemented') })
  .get('/tools/log-level-generic', (c) => { throw new Error('Not implemented') })
  .put('/tools/log-level-generic', (c) => { throw new Error('Not implemented') })
  .get('/tools/log-level-http', (c) => { throw new Error('Not implemented') })
  .put('/tools/log-level-http', (c) => { throw new Error('Not implemented') })
  .get('/tools/log-level-jobs', (c) => { throw new Error('Not implemented') })
  .put('/tools/log-level-jobs', (c) => { throw new Error('Not implemented') })
  .get('/tools/log-level-lua', (c) => { throw new Error('Not implemented') })
  .put('/tools/log-level-lua', (c) => { throw new Error('Not implemented') })
  .get('/tools/log-level-plugins', (c) => { throw new Error('Not implemented') })
  .put('/tools/log-level-plugins', (c) => { throw new Error('Not implemented') })
  .get('/tools/log-level-sqlite', (c) => { throw new Error('Not implemented') })
  .put('/tools/log-level-sqlite', (c) => { throw new Error('Not implemented') })
  .post('/tools/lookup', (c) => { throw new Error('Not implemented') })
  .get('/tools/metrics', (c) => { throw new Error('Not implemented') })
  .put('/tools/metrics', (c) => { throw new Error('Not implemented') })
  .get('/tools/metrics-prometheus', (c) => { throw new Error('Not implemented') })
  .get('/tools/now', (c) => { throw new Error('Not implemented') })
  .get('/tools/now-local', (c) => { throw new Error('Not implemented') })
  .post(
    '/tools/reconstruct',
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
  .post('/tools/reset', (c) => { throw new Error('Not implemented') })
  .post('/tools/shutdown', (c) => { throw new Error('Not implemented') })
  .get('/tools/unknown-sop-class-accepted', (c) => { throw new Error('Not implemented') })
  .put('/tools/unknown-sop-class-accepted', (c) => { throw new Error('Not implemented') })
