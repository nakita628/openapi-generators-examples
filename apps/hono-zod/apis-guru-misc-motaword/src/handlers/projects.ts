import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CMSchema,
  CancelProjectRequestSchema,
  CommentSchema,
  CommentLinksSchema,
  DocumentUpdatesSchema,
  DocumentUploadRequestSchema,
  GlossaryUploadRequestSchema,
  ListOrderTypeSchema,
  NewProjectSchema,
  NewSalesActivitySchema,
  ProjectPaymentSchema,
  ProjectStatusSchema,
  ProjectUpdateSchema,
  ReportContentSchema,
  SalesActivityTypeSchema,
  StyleGuideUploadRequestSchema,
  WebhookSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              ProjectStatusSchema.meta({
                description:
                  'progress-related project status enums are not supported, such as "translated", "proofread".',
              }),
            ),
          )
          .exactOptional(),
        with_pending: z.stringbool().default(true).exactOptional(),
        with_started: z.stringbool().default(true).exactOptional(),
        with_completed: z.stringbool().default(true).exactOptional(),
        order_by: z.enum(['id', 'status', 'delivery', 'price']).default('id').exactOptional(),
        order_type: ListOrderTypeSchema.default('desc').exactOptional(),
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['client', 'vendor'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects',
    sValidator('json', NewProjectSchema),
    sValidator(
      'form',
      z.object({
        callback_url: z
          .string()
          .meta({
            description:
              "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
          })
          .exactOptional(),
        coupon_code: z.string().meta({ description: 'Coupon code to redeem' }).exactOptional(),
        custom: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value.',
          })
          .exactOptional(),
        'documents[]': z
          .file()
          .meta({
            description:
              'Optional. You can add as many files as you want in documents[] parameter. Or you add your documents later in separate calls.',
          })
          .exactOptional(),
        'glossaries[]': z
          .file()
          .meta({ description: 'Optional. Only one glossary is supported at the moment.' })
          .exactOptional(),
        source_language: z.string().exactOptional(),
        'styleguides[]': z
          .file()
          .meta({
            description:
              'Optional. You can add as many files as you want in styleguides[] parameter. Or you add your style guides later in separate calls.',
          })
          .exactOptional(),
        'target_languages[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/from-internal-id/:projectId',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/vendor',
    sValidator(
      'query',
      z.object({
        joined: z.stringbool().exactOptional(),
        completed: z.stringbool().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['client', 'vendor', 'score'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ProjectUpdateSchema),
    sValidator(
      'form',
      z.object({
        callback_url: z
          .string()
          .meta({
            description:
              "Optional. If you provide a callback URL, we will send POST callbacks when the status of the current project is changed. Possible status changes are, 'translated', 'proofread', 'completed'.",
          })
          .exactOptional(),
        coupon_code: z.string().meta({ description: 'Coupon code to redeem' }).exactOptional(),
        custom: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Optional. This is a consistent custom data parameter that will be given to you in the response across every request of this project model. Values should be provided like this, custom[my_key] = my_value. If you previously provided one, it will be replaced.',
          })
          .exactOptional(),
        source_language: z.string().exactOptional(),
        'target_languages[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/assign-cm',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CMSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id/callback/:actionType',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        actionType: z.enum(['translated', 'proofread', 'completed']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/cancel',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CancelProjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/deliver',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id/download',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id/download/:language',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), language: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/email-quote',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id/invoice',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id/invoice.html',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id/invoice.pdf',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/launch',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ProjectPaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/package',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({ async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id/package/check',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/package/:language',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), language: z.string() })),
    sValidator(
      'query',
      z.object({ async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id/progress',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/recreate',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/reports',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ReportContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id/sales/activities',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        excludeOwner: z.string().exactOptional(),
        type: SalesActivityTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/sales/activities',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', NewSalesActivitySchema),
    sValidator(
      'form',
      z.object({
        subject: z.string().exactOptional(),
        timestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        type: z.string().meta({ description: 'Activity Type' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:id/webhooks',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:id/webhooks',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:id/webhooks',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', WebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:id/webhooks',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/activities',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/activities/:activityId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        activityId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/activities/:activityId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        activityId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', CommentSchema),
    sValidator(
      'form',
      z.object({
        comment: z.string().meta({ description: 'Comment text.' }),
        commented_at: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Unix epoch time' })
          .exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        links: CommentLinksSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/activities/:activityId/comments',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        activityId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/comments',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/documents',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['preview', 'editors'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/documents',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DocumentUpdatesSchema),
    sValidator(
      'form',
      z.object({
        'documents[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.file()),
          )
          .meta({ description: 'You can add as many files as you want in documents[] parameter.' })
          .exactOptional(),
        'schemes[]': z
          .string()
          .meta({
            description:
              'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
          })
          .exactOptional(),
        'source-links[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                name: z.string().exactOptional(),
                size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'file size in bytes. optional.' })
                  .exactOptional(),
                source: z
                  .enum(['dropbox', 'googledrive', 'icloud'])
                  .meta({
                    description:
                      'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
                  })
                  .exactOptional(),
                url: z.url().exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              'When provided, we will download the files from these URLs, in addition to files provded in `documents` parameter and then save as source documents',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/documents/:documentId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'query',
      z.object({
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['preview', 'editors'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/documents/:documentId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', DocumentUploadRequestSchema),
    sValidator(
      'form',
      z.object({
        documents: z
          .file()
          .meta({
            description:
              'Single file data. The name is plural to provide a consistent naming convention.',
          })
          .exactOptional(),
        schemes: z
          .string()
          .meta({
            description:
              'JSON string. If your documents have a scheme, as in cases of CSV files, use the same array index keys for `schemes` parameter to specify their schemes. See `Document Schemes` title in the API documentation.',
          })
          .exactOptional(),
        'source-link': z
          .object({
            name: z.string().exactOptional(),
            size: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ description: 'file size in bytes. optional.' })
              .exactOptional(),
            source: z
              .enum(['dropbox', 'googledrive', 'icloud'])
              .meta({
                description:
                  'Preferred source names are listed as enum. If you have a custom file type, simply enter that name.',
              })
              .exactOptional(),
            url: z.url().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/documents/:documentId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/documents/:documentId/download',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/documents/:documentId/translations',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/documents/:documentId/translations/download/:language',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
        language: z.string(),
      }),
    ),
    sValidator('query', z.object({ certified: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/documents/:documentId/translations/:language',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
        language: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/glossaries',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/glossaries',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', GlossaryUploadRequestSchema),
    sValidator('form', GlossaryUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/glossaries/:glossaryId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        glossaryId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/glossaries/:glossaryId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        glossaryId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', GlossaryUploadRequestSchema),
    sValidator('form', GlossaryUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/glossaries/:glossaryId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        glossaryId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/glossaries/:glossaryId/download',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        glossaryId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/strings',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/strings/package',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        format: z.string().default('tmx').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/strings/package/status',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ async_request_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/strings/:languageCode/package',
    sValidator(
      'param',
      z.object({ projectId: z.coerce.bigint().pipe(z.int64()), languageCode: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        format: z.string().default('tmx').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/strings/:languageCode/package/status',
    sValidator(
      'param',
      z.object({ projectId: z.coerce.bigint().pipe(z.int64()), languageCode: z.string() }),
    ),
    sValidator('query', z.object({ async_request_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/strings/:language',
    sValidator(
      'param',
      z.object({ projectId: z.coerce.bigint().pipe(z.int64()), language: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/styleguides',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('preview')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/styleguides',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', StyleGuideUploadRequestSchema),
    sValidator('form', StyleGuideUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/styleguides/:styleGuideId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        styleGuideId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator(
      'query',
      z.object({
        'with[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('preview')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/styleguides/:styleGuideId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        styleGuideId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', StyleGuideUploadRequestSchema),
    sValidator('form', StyleGuideUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/styleguides/:styleGuideId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        styleGuideId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/styleguides/:styleGuideId/download',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        styleGuideId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/translations',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/translations/:language',
    sValidator(
      'param',
      z.object({ projectId: z.coerce.bigint().pipe(z.int64()), language: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/vendors',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
