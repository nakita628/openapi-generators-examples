import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  InvoiceIssueSchema,
  OrderTimelineSchema,
  ResourceIdSchema,
  SubscriptionSchema,
  SubscriptionChangeSchema,
  SubscriptionInvoiceSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    sValidator(
      'query',
      z.object({
        filter: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:id/change-items',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', SubscriptionChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:id/interim-invoice',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', SubscriptionInvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:id/timeline',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:id/timeline',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', OrderTimelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:id/timeline/:messageId',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        messageId: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:id/timeline/:messageId',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        messageId: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:id/upcoming-invoices',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:id/upcoming-invoices/:invoiceId/issue',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        invoiceId: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', InvoiceIssueSchema),
    (c) => { throw new Error('Not implemented') },
  )
