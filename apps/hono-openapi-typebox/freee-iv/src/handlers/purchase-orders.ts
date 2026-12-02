import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(PurchaseOrderIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedErrorSchema)) },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedErrorSchema)) },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          company_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
              (value) => BigInt(value) >= 1n,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
          purchase_order_number: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          subject: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          partner_ids: Type.Optional(Type.String({ maxLength: 255 })),
          deal_status: Type.Optional(
            Type.Union([Type.Literal('registered'), Type.Literal('unregistered')]),
          ),
          sending_status: Type.Optional(Type.Union([Type.Literal('sent'), Type.Literal('unsent')])),
          cancel_status: Type.Optional(
            Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')]),
          ),
          payment_status: Type.Optional(
            Type.Union([Type.Literal('settled'), Type.Literal('unsettled')]),
          ),
          start_purchase_order_date: Type.Optional(
            Type.String({ format: 'date', pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' }),
          ),
          end_purchase_order_date: Type.Optional(
            Type.String({ format: 'date', pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' }),
          ),
          start_collects_on: Type.Optional(
            Type.String({ format: 'date', pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' }),
          ),
          end_collects_on: Type.Optional(
            Type.String({ format: 'date', pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PurchaseOrderResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedErrorSchema)) },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedErrorSchema)) },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator('json', toStandardSchemaV1(PurchaseOrderRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(TemplateIndexResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedErrorSchema)) },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedErrorSchema)) },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          company_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
              (value) => BigInt(value) >= 1n,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PurchaseOrderShowResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedErrorSchema)) },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedErrorSchema)) },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          company_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?\\d+$' }),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
              (value) => BigInt(value) >= 1n,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PurchaseOrderResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedErrorSchema)) },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedErrorSchema)) },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PurchaseOrderRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(PurchaseOrderCancelStatusResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedErrorSchema)) },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedErrorSchema)) },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          company_id: Type.Integer({
            minimum: 1,
            maximum: 9223372036854775000,
            description: '事業所ID',
          }),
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
              schema: resolver(toStandardSchemaV1(PurchaseOrderCancelStatusResponseSchema)),
            },
          },
        },
        '400': {
          description: 'The server could not understand the request due to invalid syntax.',
          content: {
            'application/problem+json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '401': {
          description: 'Access is unauthorized.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedErrorSchema)) },
          },
        },
        '403': {
          description: 'Access is forbidden.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(ForbiddenErrorSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedErrorSchema)) },
          },
        },
        '404': {
          description: 'The server cannot find the requested resource.',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(NotfoundErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/problem+json': {
              schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
      },
      tags: ['PurchaseOrders'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          company_id: Type.Integer({
            minimum: 1,
            maximum: 9223372036854775000,
            description: '事業所ID',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
