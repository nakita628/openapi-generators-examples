import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginatedWebhookListSchema,
  PatchedWebhookSchema,
  VersionEnumSchema,
  WebhookSchema,
  WebhookStateEnumSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/',
    describeRoute({
      operationId: 'webhooks_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedWebhookListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedWebhookListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['webhooks'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        document_events: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        review_events: z.string().exactOptional(),
        search: z.string().exactOptional(),
        signature_events: z.string().exactOptional(),
        state: z.enum(['inactive', 'active', 'disabled']).exactOptional(),
        task_events: z.string().exactOptional(),
        version: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/',
    describeRoute({
      operationId: 'webhooks_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WebhookSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WebhookSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['webhooks'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', WebhookSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        disable_message: z.string().meta({ readOnly: true }),
        disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        document_events: z.stringbool().exactOptional(),
        failure_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ readOnly: true }),
        headers: z.record(z.string(), z.any()).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        name: z.string().max(100),
        notification_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        review_events: z.stringbool().exactOptional(),
        shared_secret: z.string().max(40).exactOptional(),
        signature_events: z.stringbool().exactOptional(),
        state: WebhookStateEnumSchema.meta({ readOnly: true }),
        target: z.url().max(200),
        task_events: z.stringbool().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        version: VersionEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id/',
    describeRoute({
      operationId: 'webhooks_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WebhookSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WebhookSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['webhooks'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id/',
    describeRoute({
      operationId: 'webhooks_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WebhookSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WebhookSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['webhooks'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', WebhookSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        disable_message: z.string().meta({ readOnly: true }),
        disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        document_events: z.stringbool().exactOptional(),
        failure_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ readOnly: true }),
        headers: z.record(z.string(), z.any()).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        name: z.string().max(100),
        notification_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        review_events: z.stringbool().exactOptional(),
        shared_secret: z.string().max(40).exactOptional(),
        signature_events: z.stringbool().exactOptional(),
        state: WebhookStateEnumSchema.meta({ readOnly: true }),
        target: z.url().max(200),
        task_events: z.stringbool().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        version: VersionEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id/',
    describeRoute({
      operationId: 'webhooks_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['webhooks'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:id/',
    describeRoute({
      operationId: 'webhooks_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WebhookSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WebhookSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['webhooks'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedWebhookSchema),
    validator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        disable_message: z.string().meta({ readOnly: true }).exactOptional(),
        disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        document_events: z.stringbool().exactOptional(),
        failure_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ readOnly: true })
          .exactOptional(),
        headers: z.record(z.string(), z.any()).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        name: z.string().max(100).exactOptional(),
        notification_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        review_events: z.stringbool().exactOptional(),
        shared_secret: z.string().max(40).exactOptional(),
        signature_events: z.stringbool().exactOptional(),
        state: WebhookStateEnumSchema.meta({ readOnly: true }).exactOptional(),
        target: z.url().max(200).exactOptional(),
        task_events: z.stringbool().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        version: VersionEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id/active/',
    describeRoute({
      operationId: 'webhooks_active_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WebhookSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WebhookSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['webhooks'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', WebhookSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        disable_message: z.string().meta({ readOnly: true }),
        disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        document_events: z.stringbool().exactOptional(),
        failure_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ readOnly: true }),
        headers: z.record(z.string(), z.any()).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        name: z.string().max(100),
        notification_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        review_events: z.stringbool().exactOptional(),
        shared_secret: z.string().max(40).exactOptional(),
        signature_events: z.stringbool().exactOptional(),
        state: WebhookStateEnumSchema.meta({ readOnly: true }),
        target: z.url().max(200),
        task_events: z.stringbool().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        version: VersionEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id/inactive/',
    describeRoute({
      operationId: 'webhooks_inactive_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WebhookSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WebhookSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['webhooks'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', WebhookSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        disable_message: z.string().meta({ readOnly: true }),
        disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        document_events: z.stringbool().exactOptional(),
        failure_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ readOnly: true }),
        headers: z.record(z.string(), z.any()).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        name: z.string().max(100),
        notification_emails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.email().max(254)),
          )
          .exactOptional(),
        review_events: z.stringbool().exactOptional(),
        shared_secret: z.string().max(40).exactOptional(),
        signature_events: z.stringbool().exactOptional(),
        state: WebhookStateEnumSchema.meta({ readOnly: true }),
        target: z.url().max(200),
        task_events: z.stringbool().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        version: VersionEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
