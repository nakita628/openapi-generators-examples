import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  WithCompanyIdSchema,
  OtherCostDetailSchema,
  BadRequestErrorResponseResponse,
  UnauthorizedErrorResponseResponse,
  ForbiddenErrorResponseResponse,
  NotFoundErrorResponseResponse,
  TooManyRequestsErrorResponseResponse,
  InternalServerErrorResponseResponse,
  ConflictErrorResponseResponse,
  OtherCostIndexResponseResponse,
  OtherCostCreateResponseResponse,
  OtherCostUpdateResponseResponse,
  OtherCostRestorationResponseResponse,
  OtherCostCancellationResponseResponse,
} from '../components'

export const otherCostsHandler = new Hono()
  .get(
    '/other_costs',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価一覧',
      description:
        '<h2 id="">概要</h2>\n<p>その他原価の一覧を取得します。\n登録されているその他原価情報を一覧形式で取得できます。\n各種フィルタ条件を指定することで、特定の条件に合致するその他原価のみを取得することが可能です。\n</p>\n<h2 id="_2">定義</h2>\n<ul>\n<li>\n<p>start_amount_excluding_tax : 金額(税抜)の絞り込み下限</p>\n</li>\n<li>\n<p>end_amount_excluding_tax : 金額(税抜)の絞り込み上限</p>\n</li>\n<li>\n<p>business_ids : 案件ID(複数指定可)</p>\n</li>\n<li>\n<p>other_cost_no : その他原価No.</p>\n</li>\n<li>\n<p>start_last_updated_date : 更新日(絞り込み開始)</p>\n</li>\n<li>\n<p>end_last_updated_date : 更新日(絞り込み終了)</p>\n</li>\n<li>\n<p>start_incurred_date : 発生日の絞り込み開始日</p>\n</li>\n<li>\n<p>end_incurred_date : 発生日の絞り込み終了日</p>\n</li>\n<li>\n<p>canceled : 取消状態(デフォルト:false)</p>\n</li>\n</ul>\n<p>\n`limit`と`offset`パラメータを使用してページネーションが可能です。\nデフォルトでは20件ずつ取得され、最大100件まで一度に取得できます。\n</p>',
      operationId: 'get_other_costs',
      responses: {
        '200': OtherCostIndexResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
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
            Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
          ).annotate({ jsonSchemaExamples: [1] }),
          start_amount_excluding_tax: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
              Schema.isLessThanOrEqualToBigInt(999999999999n),
            ),
          ),
          end_amount_excluding_tax: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
              Schema.isLessThanOrEqualToBigInt(999999999999n),
            ),
          ),
          'business_ids[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length === 26, {
                      expected: 'a string of 26 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
                ),
              ),
            ),
          ),
          other_cost_no: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['OC-2024-0001'] }),
          ),
          canceled: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          start_last_updated_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
          ),
          end_last_updated_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-05-01'] }),
          ),
          start_incurred_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-01-01'] }),
          ),
          end_incurred_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-12-31'] }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/other_costs',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価登録',
      description:
        '<h2 id="">概要</h2>\n<p>新しいその他原価を登録します。\n案件に紐づくその他原価、または案件に紐づかないその他原価を登録できます。\n</p>\n<h2 id="_2">定義</h2>\n<h3>必須項目</h3>\n<ul>\n<li>\n<p>company_id : 事業所ID</p>\n</li>\n<li>\n<p>amount_excluding_tax : 金額(税抜)</p>\n</li>\n<li>\n<p>incurred_date : 発生日</p>\n</li>\n</ul>\n<h3>任意項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>memo : メモ</p>\n</li>\n</ul>',
      operationId: 'create_other_cost',
      responses: {
        '201': OtherCostCreateResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '409': ConflictErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = WithCompanyIdSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              business_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length === 26, {
                      expected: 'a string of 26 characters',
                    }),
                  ),
                ).annotate({
                  description: '案件ID',
                  jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
              ),
              amount_excluding_tax: Schema.Union([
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
                  Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
                  Schema.isLessThanOrEqualToBigInt(999999999999n),
                )
                .annotate({ description: '税抜金額', jsonSchemaExamples: [10000] }),
              incurred_date: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ description: '発生日', jsonSchemaExamples: ['2025-04-01'] }),
              memo: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'メモ',
                  jsonSchemaExamples: ['その他原価メモ'],
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['business_id', 'amount_excluding_tax', 'incurred_date', 'memo'].includes(key),
              ),
            ),
          )
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/other_costs/:id',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価詳細取得',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価の詳細情報を取得します。\n</p>',
      operationId: 'get_other_cost',
      responses: {
        '200': {
          description: 'その他原価詳細取得のレスポンス',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OtherCostDetailSchema)),
            },
          },
        },
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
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
            Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
          ).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/other_costs/:id',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価更新',
      description:
        '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価を更新します。\n送信したフィールドのみが更新され、送信しなかったフィールドは変更されません。\n</p>\n<h2 id="_2">定義</h2>\n<h3>更新可能項目</h3>\n<ul>\n<li>\n<p>business_id : 案件ID</p>\n</li>\n<li>\n<p>amount_excluding_tax : 金額(税抜)</p>\n</li>\n<li>\n<p>incurred_date : 発生日</p>\n</li>\n<li>\n<p>memo : メモ</p>\n</li>\n</ul>\n<p>※全ての項目は任意です。更新したい項目のみを送信してください。</p>\n<h2 id="_3">注意点</h2>\n<p>freee会計の取引明細インポートから登録されたその他原価は本APIでは更新できません。該当データを更新しようとした場合はエラーになります。</p>',
      operationId: 'update_other_cost',
      responses: {
        '200': OtherCostUpdateResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '409': ConflictErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = WithCompanyIdSchema
          const M1 = Schema.StructWithRest(
            Schema.Struct({
              business_id: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length === 26, {
                      expected: 'a string of 26 characters',
                    }),
                  ),
                ).annotate({
                  description: '案件ID',
                  jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                }),
              ),
              amount_excluding_tax: Schema.optionalKey(
                Schema.Union([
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
                    Schema.isGreaterThanOrEqualToBigInt(-999999999999n),
                    Schema.isLessThanOrEqualToBigInt(999999999999n),
                  )
                  .annotate({ description: '税抜金額', jsonSchemaExamples: [10000] }),
              ),
              incurred_date: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({ description: '発生日', jsonSchemaExamples: ['2025-04-01'] }),
              ),
              memo: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'メモ',
                  jsonSchemaExamples: ['その他原価メモ'],
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['business_id', 'amount_excluding_tax', 'incurred_date', 'memo'].includes(key),
              ),
            ),
          )
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/other_costs/:id/restoration',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価復元',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDの取消済みその他原価を復元します。\n</p>',
      operationId: 'restore_other_cost',
      responses: {
        '200': OtherCostRestorationResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '409': ConflictErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WithCompanyIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/other_costs/:id/cancellation',
    describeRoute({
      tags: ['other_costs'],
      summary: 'その他原価取消',
      description: '<h2 id="">概要</h2>\n<p>指定されたIDのその他原価を取り消します。\n</p>',
      operationId: 'cancel_other_cost',
      responses: {
        '200': OtherCostCancellationResponseResponse,
        '400': BadRequestErrorResponseResponse,
        '401': UnauthorizedErrorResponseResponse,
        '403': ForbiddenErrorResponseResponse,
        '404': NotFoundErrorResponseResponse,
        '409': ConflictErrorResponseResponse,
        '429': TooManyRequestsErrorResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 26, {
              expected: 'a string of 26 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WithCompanyIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
