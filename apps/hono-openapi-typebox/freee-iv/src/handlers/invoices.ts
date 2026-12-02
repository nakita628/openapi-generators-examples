import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const invoicesHandler = new Hono()
  .get(
    '/invoices',
    describeRoute({
      operationId: 'invoices/index',
      summary: '請求書一覧の取得\n',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoiceIndexResponseSchema)),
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
      tags: ['Invoices'],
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
          invoice_number: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          subject: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
          partner_ids: Type.Optional(Type.String({ maxLength: 255 })),
          payment_status: Type.Optional(
            Type.Union([
              Type.Literal('settled'),
              Type.Literal('unsettled'),
              Type.Literal('canceled'),
              Type.Literal('unprocessed'),
              Type.Literal('failed'),
            ]),
          ),
          deal_status: Type.Optional(
            Type.Union([Type.Literal('registered'), Type.Literal('unregistered')]),
          ),
          sending_status: Type.Optional(Type.Union([Type.Literal('sent'), Type.Literal('unsent')])),
          cancel_status: Type.Optional(
            Type.Union([Type.Literal('canceled'), Type.Literal('uncanceled')]),
          ),
          start_billing_date: Type.Optional(
            Type.String({ format: 'date', pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' }),
          ),
          end_billing_date: Type.Optional(
            Type.String({ format: 'date', pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' }),
          ),
          start_payment_date: Type.Optional(
            Type.String({ format: 'date', pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' }),
          ),
          end_payment_date: Type.Optional(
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
          sales_management_origin: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceResponseSchema)) },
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
      tags: ['Invoices'],
    }),
    validator('json', toStandardSchemaV1(InvoiceRequestSchema)),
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
      tags: ['Invoices'],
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
    '/invoices/:id',
    describeRoute({
      operationId: 'invoices/show',
      summary: '請求書の取得\n',
      description: '指定されたIDの請求書を返します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceShowResponseSchema)) },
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
      tags: ['Invoices'],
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
    '/invoices/:id',
    describeRoute({
      operationId: 'invoices/update',
      summary: '請求書の更新\n',
      description:
        '請求書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceResponseSchema)) },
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
      tags: ['Invoices'],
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
    validator('json', toStandardSchemaV1(InvoiceRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoiceCancelStatusResponseSchema)),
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
      tags: ['Invoices'],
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
    '/invoices/:id/uncancel',
    describeRoute({
      operationId: 'invoices/uncancel',
      summary: '取消された請求書の復元\n',
      description: '指定された取消済み請求書を復元します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoiceCancelStatusResponseSchema)),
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
      tags: ['Invoices'],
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
