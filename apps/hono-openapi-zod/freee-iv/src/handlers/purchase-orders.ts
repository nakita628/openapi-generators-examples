import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PurchaseOrderCancelStatusResponseSchema,
  PurchaseOrderIndexResponseSchema,
  PurchaseOrderRequestSchema,
  PurchaseOrderResponseSchema,
  PurchaseOrderShowResponseSchema,
  TemplateIndexResponseSchema,
  AccessDeniedErrorSchema,
  BadRequestSchema,
  ForbiddenErrorSchema,
  InternalServerErrorSchema,
  NotfoundErrorSchema,
  UnauthorizedErrorSchema,
} from '../components'

export const purchaseOrdersHandler = new Hono()
  .get(
    '/purchase_orders',
    describeRoute({
      operationId: 'purchase_orders/index',
      summary: '発注書一覧の取得\n',
      description: '発注書の一覧を返します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PurchaseOrderIndexResponseSchema) } },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: { 'application/problem+json': { schema: resolver(BadRequestSchema) } },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': { schema: resolver(ForbiddenErrorSchema) },
            'application/json': { schema: resolver(AccessDeniedErrorSchema) },
          },
        },
        '500': {
          description: 'Server error',
          content: { 'application/problem+json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        purchase_order_number: z.string().min(1).max(255).exactOptional(),
        subject: z.string().min(1).max(255).exactOptional(),
        partner_ids: z.string().max(255).exactOptional(),
        deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
        sending_status: z.enum(['sent', 'unsent']).exactOptional(),
        cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
        payment_status: z.enum(['settled', 'unsettled']).exactOptional(),
        start_purchase_order_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_purchase_order_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        start_collects_on: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_collects_on: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/purchase_orders',
    describeRoute({
      operationId: 'purchase_orders/create',
      summary: '発注書の作成\n',
      description:
        '発注書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: { 'application/json': { schema: resolver(PurchaseOrderResponseSchema) } },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: { 'application/problem+json': { schema: resolver(BadRequestSchema) } },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': { schema: resolver(ForbiddenErrorSchema) },
            'application/json': { schema: resolver(AccessDeniedErrorSchema) },
          },
        },
        '500': {
          description: 'Server error',
          content: { 'application/problem+json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator('json', PurchaseOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_orders/templates',
    describeRoute({
      operationId: 'purchase_orders/templates/index',
      summary: '使用可能な発注書の帳票テンプレート一覧の取得\n',
      description: '使用可能な発注書の帳票テンプレート一覧を返します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(TemplateIndexResponseSchema) } },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: { 'application/problem+json': { schema: resolver(BadRequestSchema) } },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': { schema: resolver(ForbiddenErrorSchema) },
            'application/json': { schema: resolver(AccessDeniedErrorSchema) },
          },
        },
        '500': {
          description: 'Server error',
          content: { 'application/problem+json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_orders/:id',
    describeRoute({
      operationId: 'purchase_orders/show',
      summary: '発注書の取得\n',
      description: '指定されたIDの発注書を返します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PurchaseOrderShowResponseSchema) } },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: { 'application/problem+json': { schema: resolver(BadRequestSchema) } },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': { schema: resolver(ForbiddenErrorSchema) },
            'application/json': { schema: resolver(AccessDeniedErrorSchema) },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: { 'application/problem+json': { schema: resolver(NotfoundErrorSchema) } },
        },
        '500': {
          description: 'Server error',
          content: { 'application/problem+json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
      }),
    ),
    validator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/purchase_orders/:id',
    describeRoute({
      operationId: 'purchase_orders/update',
      summary: '発注書の更新\n',
      description:
        '発注書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(PurchaseOrderResponseSchema) } },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: { 'application/problem+json': { schema: resolver(BadRequestSchema) } },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': { schema: resolver(ForbiddenErrorSchema) },
            'application/json': { schema: resolver(AccessDeniedErrorSchema) },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: { 'application/problem+json': { schema: resolver(NotfoundErrorSchema) } },
        },
        '500': {
          description: 'Server error',
          content: { 'application/problem+json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
      }),
    ),
    validator('json', PurchaseOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/purchase_orders/:id/cancel',
    describeRoute({
      operationId: 'purchase_orders/cancel',
      summary: '発注書の取消\n',
      description:
        '指定された発注書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(PurchaseOrderCancelStatusResponseSchema) },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: { 'application/problem+json': { schema: resolver(BadRequestSchema) } },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': { schema: resolver(ForbiddenErrorSchema) },
            'application/json': { schema: resolver(AccessDeniedErrorSchema) },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: { 'application/problem+json': { schema: resolver(NotfoundErrorSchema) } },
        },
        '500': {
          description: 'Server error',
          content: { 'application/problem+json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/purchase_orders/:id/uncancel',
    describeRoute({
      operationId: 'purchase_orders/uncancel',
      summary: '取消された発注書の復元\n',
      description: '指定された取消済み発注書を復元します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(PurchaseOrderCancelStatusResponseSchema) },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: { 'application/problem+json': { schema: resolver(BadRequestSchema) } },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: { 'application/json': { schema: resolver(UnauthorizedErrorSchema) } },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': { schema: resolver(ForbiddenErrorSchema) },
            'application/json': { schema: resolver(AccessDeniedErrorSchema) },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: { 'application/problem+json': { schema: resolver(NotfoundErrorSchema) } },
        },
        '500': {
          description: 'Server error',
          content: { 'application/problem+json': { schema: resolver(InternalServerErrorSchema) } },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
