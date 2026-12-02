import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrderIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
            },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
          purchase_order_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          partner_ids: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          deal_status: Schema.optionalKey(Schema.Literals(['registered', 'unregistered'])),
          sending_status: Schema.optionalKey(Schema.Literals(['sent', 'unsent'])),
          cancel_status: Schema.optionalKey(Schema.Literals(['canceled', 'uncanceled'])),
          payment_status: Schema.optionalKey(Schema.Literals(['settled', 'unsettled'])),
          start_purchase_order_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_purchase_order_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          start_collects_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_collects_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrderResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
            },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator('json', Schema.toStandardSchemaV1(PurchaseOrderRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
            },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrderShowResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
            },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrderResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
            },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PurchaseOrderRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrderCancelStatusResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
            },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
            )
            .annotate({ description: '事業所ID' }),
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrderCancelStatusResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)),
            },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedErrorSchema)),
            },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedErrorSchema)),
            },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(9223372036854774784n),
            )
            .annotate({ description: '事業所ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
