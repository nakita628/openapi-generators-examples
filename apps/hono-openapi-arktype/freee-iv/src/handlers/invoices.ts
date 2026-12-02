import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvoiceCancelStatusResponseSchema,
  InvoiceIndexResponseSchema,
  InvoiceRequestSchema,
  InvoiceResponseSchema,
  InvoiceShowResponseSchema,
  TemplateIndexResponseSchema,
  AccessDeniedErrorSchema,
  BadRequestSchema,
  ForbiddenErrorSchema,
  InternalServerErrorSchema,
  NotfoundErrorSchema,
  UnauthorizedErrorSchema,
} from '../components'

export const invoicesHandler = new Hono()
  .get(
    '/invoices',
    describeRoute({
      operationId: 'invoices/index',
      summary: '請求書一覧の取得\n',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(InvoiceIndexResponseSchema) } },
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
      tags: ['Invoices'],
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'invoice_number?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'subject?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'partner_ids?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'payment_status?': "'settled' | 'unsettled' | 'canceled' | 'unprocessed' | 'failed'",
        'deal_status?': "'registered' | 'unregistered'",
        'sending_status?': "'sent' | 'unsent'",
        'cancel_status?': "'canceled' | 'uncanceled'",
        'start_billing_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_billing_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'start_payment_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'end_payment_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 2147483647'),
        'sales_management_origin?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invoices',
    describeRoute({
      operationId: 'invoices/create',
      summary: '請求書の作成\n',
      description:
        '請求書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: { 'application/json': { schema: resolver(InvoiceResponseSchema) } },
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
      tags: ['Invoices'],
    }),
    validator('json', InvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/templates',
    describeRoute({
      operationId: 'invoices/templates/index',
      summary: '使用可能な請求書の帳票テンプレート一覧の取得\n',
      description: '使用可能な請求書の帳票テンプレート一覧を返します。',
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
      tags: ['Invoices'],
    }),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invoices/:id',
    describeRoute({
      operationId: 'invoices/show',
      summary: '請求書の取得\n',
      description: '指定されたIDの請求書を返します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(InvoiceShowResponseSchema) } },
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
      tags: ['Invoices'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        company_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:id',
    describeRoute({
      operationId: 'invoices/update',
      summary: '請求書の更新\n',
      description:
        '請求書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(InvoiceResponseSchema) } },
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
      tags: ['Invoices'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', InvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:id/cancel',
    describeRoute({
      operationId: 'invoices/cancel',
      summary: '請求書の取消\n',
      description:
        '指定された請求書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(InvoiceCancelStatusResponseSchema) } },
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
      tags: ['Invoices'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
          )
          .describe('事業所ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/invoices/:id/uncancel',
    describeRoute({
      operationId: 'invoices/uncancel',
      summary: '取消された請求書の復元\n',
      description: '指定された取消済み請求書を復元します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(InvoiceCancelStatusResponseSchema) } },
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
      tags: ['Invoices'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'json',
      type({
        company_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow(
            (data, ctx) =>
              data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
          )
          .describe('事業所ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
