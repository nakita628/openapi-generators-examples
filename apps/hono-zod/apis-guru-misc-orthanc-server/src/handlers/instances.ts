import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const instancesHandler = new Hono()
  .get(
    '/instances',
    sValidator(
      'query',
      z.object({
        expand: z.string().exactOptional(),
        full: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        requestedTags: z.string().exactOptional(),
        short: z.stringbool().exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/instances', (c) => { throw new Error('Not implemented') })
  .get(
    '/instances/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        full: z.stringbool().exactOptional(),
        requestedTags: z.string().exactOptional(),
        short: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/instances/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/instances/:id/anonymize',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          DicomVersion: z
            .string()
            .meta({
              description:
                'Version of the DICOM standard to be used for anonymization. Check out configuration option `DeidentifyLogsDicomVersion` for possible values.',
            })
            .exactOptional(),
          Force: z
            .boolean()
            .meta({
              description:
                'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
            })
            .exactOptional(),
          Keep: z
            .array(z.string())
            .meta({
              description:
                'List of DICOM tags whose value must not be destroyed by the anonymization. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            })
            .exactOptional(),
          KeepPrivateTags: z
            .boolean()
            .meta({
              description: 'Keep the private tags from the DICOM instances (defaults to `false`)',
            })
            .exactOptional(),
          KeepSource: z
            .boolean()
            .meta({
              description:
                'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
            })
            .exactOptional(),
          PrivateCreator: z
            .string()
            .meta({ description: 'The private creator to be used for private tags in `Replace`' })
            .exactOptional(),
          Remove: z
            .array(z.string())
            .meta({
              description:
                'List of additional tags to be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            })
            .exactOptional(),
          Replace: z
            .object({})
            .meta({
              description:
                'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            })
            .exactOptional(),
          Transcode: z
            .string()
            .meta({
              description:
                'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ full: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instances/:id/attachments/:name',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:id/attachments/:name',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/attachments/:name/compress',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/compressed-data',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/compressed-md5',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/compressed-size',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/data',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/info',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/is-compressed',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/md5',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/attachments/:name/size',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/attachments/:name/uncompress',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/attachments/:name/verify-md5',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/content',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ '...': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/instances/:id/export', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/instances/:id/file',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/instances/:id/frames', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/instances/:id/frames/:frame',
    sValidator('param', z.object({ frame: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/image-int16',
    sValidator(
      'param',
      z.object({
        frame: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        returnUnsupportedImage: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/image-uint16',
    sValidator(
      'param',
      z.object({
        frame: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        returnUnsupportedImage: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/image-uint8',
    sValidator(
      'param',
      z.object({
        frame: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        returnUnsupportedImage: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/matlab',
    sValidator(
      'param',
      z.object({
        frame: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/numpy',
    sValidator(
      'param',
      z.object({
        frame: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        compress: z.stringbool().exactOptional(),
        rescale: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/preview',
    sValidator(
      'param',
      z.object({
        frame: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        returnUnsupportedImage: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/raw',
    sValidator(
      'param',
      z.object({
        frame: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/raw.gz',
    sValidator(
      'param',
      z.object({
        frame: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/frames/:frame/rendered',
    sValidator(
      'param',
      z.object({
        frame: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        id: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        returnUnsupportedImage: z.stringbool().exactOptional(),
        smooth: z.stringbool().exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'window-center': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'window-width': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/header',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ short: z.stringbool().exactOptional(), simplify: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/image-int16',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        returnUnsupportedImage: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/image-uint16',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        returnUnsupportedImage: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/image-uint8',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        returnUnsupportedImage: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/instances/:id/matlab', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/instances/:id/metadata',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/metadata/:name',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-none-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instances/:id/metadata/:name',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:id/metadata/:name',
    sValidator('param', z.object({ id: z.string(), name: z.string() })),
    sValidator('header', z.object({ 'if-match': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/modify',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          Force: z
            .boolean()
            .meta({
              description:
                'Allow the modification of tags related to DICOM identifiers, at the risk of breaking the DICOM model of the real world',
            })
            .exactOptional(),
          Keep: z
            .array(z.string())
            .meta({
              description:
                'Keep the original value of the specified tags, to be chosen among the `StudyInstanceUID`, `SeriesInstanceUID` and `SOPInstanceUID` tags. Avoid this feature as much as possible, as this breaks the DICOM model of the real world.',
            })
            .exactOptional(),
          KeepSource: z
            .boolean()
            .meta({
              description:
                'If set to `false`, instructs Orthanc to the remove original resources. By default, the original resources are kept in Orthanc.',
            })
            .exactOptional(),
          PrivateCreator: z
            .string()
            .meta({ description: 'The private creator to be used for private tags in `Replace`' })
            .exactOptional(),
          Remove: z
            .array(z.string())
            .meta({
              description:
                'List of tags that must be removed from the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            })
            .exactOptional(),
          RemovePrivateTags: z
            .boolean()
            .meta({
              description: 'Remove the private tags from the DICOM instances (defaults to `false`)',
            })
            .exactOptional(),
          Replace: z
            .object({})
            .meta({
              description:
                'Associative array to change the value of some DICOM tags in the DICOM instances. Starting with Orthanc 1.9.4, paths to subsequences can be provided using the same syntax as the `dcmodify` command-line tool (wildcards are supported as well).',
            })
            .exactOptional(),
          Transcode: z
            .string()
            .meta({
              description:
                'Transcode the DICOM instances to the provided DICOM transfer syntax: https://book.orthanc-server.com/faq/transcoding.html',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/module',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        'ignore-length': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        short: z.stringbool().exactOptional(),
        simplify: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/numpy',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        compress: z.stringbool().exactOptional(),
        rescale: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/patient',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        full: z.stringbool().exactOptional(),
        requestedTags: z.string().exactOptional(),
        short: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/instances/:id/pdf', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/instances/:id/preview',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        returnUnsupportedImage: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:id/reconstruct',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          ReconstructFiles: z
            .boolean()
            .meta({
              description:
                "Also reconstruct the files of the resources (e.g: apply IngestTranscoding, StorageCompression). 'false' by default. (New in Orthanc 1.11.0)",
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/rendered',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        returnUnsupportedImage: z.stringbool().exactOptional(),
        smooth: z.stringbool().exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'window-center': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        'window-width': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/series',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        full: z.stringbool().exactOptional(),
        requestedTags: z.string().exactOptional(),
        short: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/simplified-tags',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        'ignore-length': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/instances/:id/statistics', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/instances/:id/study',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        full: z.stringbool().exactOptional(),
        requestedTags: z.string().exactOptional(),
        short: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:id/tags',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        'ignore-length': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        short: z.stringbool().exactOptional(),
        simplify: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
