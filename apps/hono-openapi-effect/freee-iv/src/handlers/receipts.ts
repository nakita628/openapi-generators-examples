import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ReceiptCancelStatusResponseSchema,
  ReceiptIndexResponseSchema,
  ReceiptRequestSchema,
  ReceiptResponseSchema,
  ReceiptShowResponseSchema,
  TemplateIndexResponseSchema,
  AccessDeniedErrorSchema,
  BadRequestSchema,
  ForbiddenErrorSchema,
  InternalServerErrorSchema,
  NotfoundErrorSchema,
  UnauthorizedErrorSchema,
} from '../components'

export const receiptsHandler = new Hono()
  .get(
    '/receipts',
    describeRoute({
      operationId: 'receipts/index',
      summary: '領収書一覧の取得\n',
      description: '領収書の一覧を返します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptIndexResponseSchema)),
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
      tags: ['Receipts'],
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
          receipt_number: Schema.optionalKey(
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
          payment_status: Schema.optionalKey(Schema.Literals(['settled', 'unsettled'])),
          cancel_status: Schema.optionalKey(Schema.Literals(['canceled', 'uncanceled'])),
          start_receipt_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
              Schema.isPattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
            ),
          ),
          end_receipt_date: Schema.optionalKey(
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
    '/receipts',
    describeRoute({
      operationId: 'receipts/create',
      summary: '領収書の作成\n',
      description:
        '領収書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      responses: {
        '201': {
          description: 'The request has succeeded and a new resource has been created as a result.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptResponseSchema)),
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
      tags: ['Receipts'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReceiptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/receipts/templates',
    describeRoute({
      operationId: 'receipts/templates/index',
      summary: '使用可能な領収書の帳票テンプレート一覧の取得\n',
      description: '使用可能な領収書の帳票テンプレート一覧を返します。',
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
      tags: ['Receipts'],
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
    '/receipts/:id',
    describeRoute({
      operationId: 'receipts/show',
      summary: '領収書の取得\n',
      description: '指定されたIDの領収書を返します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptShowResponseSchema)),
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
      tags: ['Receipts'],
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
    '/receipts/:id',
    describeRoute({
      operationId: 'receipts/update',
      summary: '領収書の更新\n',
      description:
        '領収書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptResponseSchema)),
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
      tags: ['Receipts'],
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
    validator('json', Schema.toStandardSchemaV1(ReceiptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/receipts/:id/cancel',
    describeRoute({
      operationId: 'receipts/cancel',
      summary: '領収書の取消\n',
      description:
        '指定された領収書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptCancelStatusResponseSchema)),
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
      tags: ['Receipts'],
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
    '/receipts/:id/uncancel',
    describeRoute({
      operationId: 'receipts/uncancel',
      summary: '取消された領収書の復元\n',
      description: '指定された取消済み領収書を復元します。',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptCancelStatusResponseSchema)),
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
      tags: ['Receipts'],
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
