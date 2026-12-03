import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const seriesHandler = new Hono()
  .get(
    '/series',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/series/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/series/:id/anonymize',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Asynchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
            }),
          ),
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
          Permissive: Type.Optional(
            Type.Boolean({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Priority: Type.Optional(
            Type.Number({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
          Synchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/archive',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filename: Type.Optional(Type.String()),
        transcode: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/series/:id/archive',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Asynchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
            }),
          ),
          Priority: Type.Optional(
            Type.Number({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Synchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            }),
          ),
          Transcode: Type.Optional(
            Type.String({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/attachments',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ full: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/attachments/:name',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/series/:id/attachments/:name',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/series/:id/attachments/:name',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/series/:id/attachments/:name/compress',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/attachments/:name/compressed-data',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/attachments/:name/compressed-md5',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/attachments/:name/compressed-size',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/attachments/:name/data',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/attachments/:name/info',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/attachments/:name/is-compressed',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/attachments/:name/md5',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/attachments/:name/size',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/series/:id/attachments/:name/uncompress',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/series/:id/attachments/:name/verify-md5',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/instances',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/instances-tags',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/media',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        extended: Type.Optional(Type.String()),
        filename: Type.Optional(Type.String()),
        transcode: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/series/:id/media',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Asynchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, create the archive in asynchronous mode, which means that a job is submitted to create the archive in background.',
            }),
          ),
          Extended: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, will include additional tags such as `SeriesDescription`, leading to a so-called *extended DICOMDIR*. Default value is `false`.',
            }),
          ),
          Priority: Type.Optional(
            Type.Number({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
            }),
          ),
          Synchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, create the archive in synchronous mode, which means that the HTTP answer will directly contain the ZIP file. This is the default, easy behavior. However, if global configuration option "SynchronousZipStream" is set to "false", asynchronous transfers should be preferred for large amount of data, as the creation of the temporary file might lead to network timeouts.',
            }),
          ),
          Transcode: Type.Optional(
            Type.String({
              description:
                'If present, the DICOM files in the archive will be transcoded to the provided transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/metadata',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/metadata/:name',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/series/:id/metadata/:name',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/series/:id/metadata/:name',
    tbValidator('param', Type.Object({ id: Type.String(), name: Type.String() })),
    tbValidator('header', Type.Object({ 'if-match': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/series/:id/modify',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          Asynchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in asynchronous mode, which means that the REST API call will immediately return, reporting the identifier of a job. Prefer this flavor wherever possible.',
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
                'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
            }),
          ),
          KeepSource: Type.Optional(
            Type.Boolean({
              description:
                'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
            }),
          ),
          Permissive: Type.Optional(
            Type.Boolean({
              description: 'If `true`, ignore errors during the individual steps of the job.',
            }),
          ),
          Priority: Type.Optional(
            Type.Number({
              description:
                'In asynchronous mode, the priority of the job. The lower the value, the higher the priority.',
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
              description: 'Remove the private tags from the DICOM instances (defaults to `false`)',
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
          Synchronous: Type.Optional(
            Type.Boolean({
              description:
                'If `true`, run the job in synchronous mode, which means that the HTTP answer will directly contain the result of the job. This is the default, easy behavior, but it is *not* desirable for long jobs, as it might lead to network timeouts.',
            }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/module',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/numpy',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/ordered-slices',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/patient',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/series/:id/reconstruct',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/shared-tags',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/statistics',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/series/:id/study',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
