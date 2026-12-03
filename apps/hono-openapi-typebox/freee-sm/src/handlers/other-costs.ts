import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
      toStandardSchemaV1(
        Type.Object({
          company_id: Codec(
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
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_amount_excluding_tax: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -999999999999,
                  () => 'must be >= -999999999999',
                ),
                (value) => Number(value) <= 999999999999,
                () => 'must be <= 999999999999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          end_amount_excluding_tax: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -999999999999,
                  () => 'must be >= -999999999999',
                ),
                (value) => Number(value) <= 999999999999,
                () => 'must be <= 999999999999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'business_ids[]': Type.Optional(
            Type.Array(
              Type.String({
                minLength: 26,
                maxLength: 26,
                examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
              }),
            ),
          ),
          other_cost_no: Type.Optional(Type.String({ examples: ['OC-2024-0001'] })),
          canceled: Type.Optional(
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
          start_last_updated_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-01-01'] }),
          ),
          end_last_updated_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-05-01'] }),
          ),
          start_incurred_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-01-01'] }),
          ),
          end_incurred_date: Type.Optional(
            Type.String({ format: 'date', examples: ['2025-12-31'] }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
      toStandardSchemaV1(
        Type.Intersect([
          WithCompanyIdSchema,
          Type.Object(
            {
              business_id: Type.Optional(
                Type.Union([
                  Type.String({
                    minLength: 26,
                    maxLength: 26,
                    description: '案件ID',
                    examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                  }),
                  Type.Null(),
                ]),
              ),
              amount_excluding_tax: Type.Integer({
                minimum: -999999999999,
                maximum: 999999999999,
                description: '税抜金額',
                examples: [10000],
              }),
              incurred_date: Type.String({
                format: 'date',
                description: '発生日',
                examples: ['2025-04-01'],
              }),
              memo: Type.Optional(
                Type.Union([
                  Type.String({ description: 'メモ', examples: ['その他原価メモ'] }),
                  Type.Null(),
                ]),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OtherCostDetailSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            minLength: 26,
            maxLength: 26,
            examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
          }),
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
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 9223372036854776000,
              () => 'must be <= 9223372036854776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            minLength: 26,
            maxLength: 26,
            examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          WithCompanyIdSchema,
          Type.Object(
            {
              business_id: Type.Optional(
                Type.Union([
                  Type.String({
                    minLength: 26,
                    maxLength: 26,
                    description: '案件ID',
                    examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
                  }),
                  Type.Null(),
                ]),
              ),
              amount_excluding_tax: Type.Optional(
                Type.Integer({
                  minimum: -999999999999,
                  maximum: 999999999999,
                  description: '税抜金額',
                  examples: [10000],
                }),
              ),
              incurred_date: Type.Optional(
                Type.String({ format: 'date', description: '発生日', examples: ['2025-04-01'] }),
              ),
              memo: Type.Optional(
                Type.Union([
                  Type.String({ description: 'メモ', examples: ['その他原価メモ'] }),
                  Type.Null(),
                ]),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            minLength: 26,
            maxLength: 26,
            examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WithCompanyIdSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            minLength: 26,
            maxLength: 26,
            examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WithCompanyIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
