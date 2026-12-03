import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ActiveWidgetSchema,
  AddOrUpdateDocumentRequestSchema,
  AnalyticsCollectionSchema,
  ContinuousProjectSchema,
  ContinuousProjectDocumentProgressBodySchema,
  ContinuousProjectDocumentStringsBodySchema,
  ContinuousProjectUpdateContentSchema,
  GetQuotesForDocumentsBodySchema,
  GetQuotesForLanguagesBodySchema,
  InstantTranslationRequestSchema,
  SubscriptionSchema,
} from '../components'

export const continuousProjectsHandler = new Hono()
  .get(
    '/continuous_projects',
    sValidator(
      'query',
      z.object({ type: z.literal('active').nullable().default('active').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/continuous_projects', sValidator('json', ContinuousProjectSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/continuous_projects/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ContinuousProjectUpdateContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/continuous_projects/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:id/analytics-token',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/collect-analytics',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AnalyticsCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/complete',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/documents/quote',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', GetQuotesForDocumentsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/documents/:documentId/complete',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/documents/:documentId/quote',
    sValidator(
      'param',
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/languages/quote',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', GetQuotesForLanguagesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/languages/:targetLanguage/complete',
    sValidator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), targetLanguage: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/languages/:targetLanguage/quote',
    sValidator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), targetLanguage: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:id/subscription',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/continuous_projects/:id/subscription',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/subscription',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/continuous_projects/:id/subscription',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/continuous_projects/:id/subscription/payment',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/translate/:targetLanguage',
    sValidator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), targetLanguage: z.string() }),
    ),
    sValidator('json', InstantTranslationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/documents',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ filterByLanguage: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/documents',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AddOrUpdateDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/documents/progress',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ContinuousProjectDocumentProgressBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/documents/strings',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ContinuousProjectDocumentStringsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/documents/:documentId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/documents/:documentId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', AddOrUpdateDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/documents/:documentId/progress',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        documentId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('query', z.object({ filterByLanguage: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/documents/:documentId/strings',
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
    '/continuous_projects/:projectId/invoices',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/progress',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ filterByLanguage: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/strings',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/strings/cached',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ flatten: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/continuous_projects/:projectId/strings/cached',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        locale: z.string().exactOptional(),
        file_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/strings/recache-tms',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        locale: z.string().exactOptional(),
        file_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/widgets',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/widgets',
    sValidator('param', z.object({ projectId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ActiveWidgetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/widgets/:widgetId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        widgetId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/widgets/:widgetId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        widgetId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', ActiveWidgetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/continuous_projects/:projectId/widgets/:widgetId',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        widgetId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/widgets/:widgetId/reset-token',
    sValidator(
      'param',
      z.object({
        projectId: z.coerce.bigint().pipe(z.int64()),
        widgetId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
