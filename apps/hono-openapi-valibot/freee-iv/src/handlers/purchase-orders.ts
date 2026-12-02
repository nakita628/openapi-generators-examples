import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        company_id: v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
        ),
        purchase_order_number: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        subject: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        deal_status: v.optional(v.picklist(['registered', 'unregistered'])),
        sending_status: v.optional(v.picklist(['sent', 'unsent'])),
        cancel_status: v.optional(v.picklist(['canceled', 'uncanceled'])),
        payment_status: v.optional(v.picklist(['settled', 'unsettled'])),
        start_purchase_order_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_purchase_order_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        start_collects_on: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        end_collects_on: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
        ),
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
    validator(
      'query',
      v.object({
        company_id: v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
        ),
      }),
    ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        company_id: v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
        ),
      }),
    ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2147483647),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854774784n),
          ),
          v.description('事業所ID'),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        company_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854774784n),
          ),
          v.description('事業所ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
