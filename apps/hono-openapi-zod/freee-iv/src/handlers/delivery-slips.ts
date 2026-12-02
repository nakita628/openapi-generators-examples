import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeliverySlipCancelStatusResponseSchema,
  DeliverySlipIndexResponseSchema,
  DeliverySlipRequestSchema,
  DeliverySlipResponseSchema,
  DeliverySlipShowResponseSchema,
  TemplateIndexResponseSchema,
  AccessDeniedErrorSchema,
  BadRequestSchema,
  ForbiddenErrorSchema,
  InternalServerErrorSchema,
  NotfoundErrorSchema,
  UnauthorizedErrorSchema,
} from '../components'

export const deliverySlipsHandler = new Hono()
  .get(
    '/delivery_slips',
    describeRoute({
      operationId: 'delivery_slips/index',
      summary: '納品書一覧の取得\n',
      description: '納品書の一覧を返します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(DeliverySlipIndexResponseSchema) } },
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
      tags: ['DeliverySlips'],
    }),
    validator(
      'query',
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        delivery_slip_number: z.string().min(1).max(255).exactOptional(),
        subject: z.string().min(1).max(255).exactOptional(),
        partner_ids: z.string().max(255).exactOptional(),
        payment_status: z.enum(['settled', 'unsettled']).exactOptional(),
        deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
        sending_status: z.enum(['sent', 'unsent']).exactOptional(),
        cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
        start_delivery_slip_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_delivery_slip_date: z.iso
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
        sales_management_origin: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/delivery_slips',
    describeRoute({
      operationId: 'delivery_slips/create',
      summary: '納品書の作成\n',
      description:
        '納品書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: { 'application/json': { schema: resolver(DeliverySlipResponseSchema) } },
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
      tags: ['DeliverySlips'],
    }),
    validator('json', DeliverySlipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery_slips/templates',
    describeRoute({
      operationId: 'delivery_slips/templates/index',
      summary: '使用可能な納品書の帳票テンプレート一覧の取得\n',
      description: '使用可能な納品書の帳票テンプレート一覧を返します。',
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
      tags: ['DeliverySlips'],
    }),
    validator('query', z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/delivery_slips/:id',
    describeRoute({
      operationId: 'delivery_slips/show',
      summary: '納品書の取得\n',
      description: '指定されたIDの納品書を返します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(DeliverySlipShowResponseSchema) } },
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
      tags: ['DeliverySlips'],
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
    '/delivery_slips/:id',
    describeRoute({
      operationId: 'delivery_slips/update',
      summary: '納品書の更新\n',
      description:
        '納品書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(DeliverySlipResponseSchema) } },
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
      tags: ['DeliverySlips'],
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
    validator('json', DeliverySlipRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/delivery_slips/:id/cancel',
    describeRoute({
      operationId: 'delivery_slips/cancel',
      summary: '納品書の取消\n',
      description:
        '指定された納品書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(DeliverySlipCancelStatusResponseSchema) },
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
      tags: ['DeliverySlips'],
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
    '/delivery_slips/:id/uncancel',
    describeRoute({
      operationId: 'delivery_slips/uncancel',
      summary: '取消された納品書の復元\n',
      description: '指定された取消済み納品書を復元します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(DeliverySlipCancelStatusResponseSchema) },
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
      tags: ['DeliverySlips'],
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
