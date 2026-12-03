import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CategoryCdSchema,
  ErrorInfoSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  LawsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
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

export const lawsHandler = new Hono().get(
  '/laws',
  describeRoute({
    tags: ['laws-api'],
    summary: '法令一覧取得API',
    operationId: 'get-laws',
    description:
      '## 概要\n> &nbsp;&nbsp;指定条件に該当する法令データが返却されます。<br>\n> &nbsp;&nbsp;例えば、法令名（`law_title`）を指定した場合、指定した法令名を含む法令データが返却されます。<br>\n> &nbsp;&nbsp;法令種別（`law_type`）を指定した場合、指定した法令種別の法令データが返却されます。<br>\n> &nbsp;&nbsp;指定必須のパラメータはありません。また、全パラメータを組み合わせる必要もありません。<br>\n> &nbsp;&nbsp;必要なパラメータを組み合わせて法令データを取得することができます。<br>\n\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントは、指定条件に該当するデータを`laws`に格納します。<br>\n> &nbsp;&nbsp;`laws`配下に格納されるデータの解説は以下のとおりです。<br>\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しないデータが格納されます。\n<br>\n\n> * `revision_info`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存するデータが格納されます。<br>\n>> &nbsp;&nbsp;&nbsp;法令の時点（`asof`）を指定した場合はその時点で最新の改正履歴を格納します。<br>\n\n> * `current_revision_info`\n>>  &nbsp;&nbsp;&nbsp;法令の時点（`asof`）等の指定にかかわらず、現時点で最新の改正履歴を格納します。<br>\n',
    responses: {
      '200': {
        description: '200 リクエスト処理、レスポンス処理が正しく行えた時',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LawsResponseSchema)),
            examples: { 'Example 1': { $ref: '#/components/examples/example_laws_json' } },
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(LawsResponseSchema)),
            examples: { 'Example 2': { $ref: '#/components/examples/example_laws_xml' } },
          },
        },
      },
      '400': {
        description: '400 Bad Request API クライアント側の問題によるエラー発生時',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: { 'Example 1': { $ref: '#/components/examples/example_laws_400error_json' } },
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: { 'Example 2': { $ref: '#/components/examples/example_laws_400error_xml' } },
          },
        },
      },
      '500': {
        description: '500 Internal Server Error サーバ内処理でエラー発生時',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: { 'Example 1': { $ref: '#/components/examples/example_laws_500error_json' } },
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: { 'Example 2': { $ref: '#/components/examples/example_laws_500error_xml' } },
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        law_id: Type.Optional(Type.String()),
        law_num: Type.Optional(Type.String()),
        law_num_era: Type.Optional(LawNumEraSchema),
        law_num_num: Type.Optional(Type.String()),
        law_num_type: Type.Optional(LawNumTypeSchema),
        law_num_year: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        law_title: Type.Optional(Type.String()),
        law_title_kana: Type.Optional(Type.String()),
        law_type: Type.Optional(Type.Array(LawTypeSchema)),
        amendment_law_id: Type.Optional(Type.String()),
        asof: Type.Optional(Type.String({ format: 'date' })),
        category_cd: Type.Optional(Type.Array(CategoryCdSchema)),
        mission: Type.Optional(Type.Array(MissionSchema)),
        omit_current_revision_info: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        promulgation_date_from: Type.Optional(Type.String({ format: 'date' })),
        promulgation_date_to: Type.Optional(Type.String({ format: 'date' })),
        repeal_status: Type.Optional(Type.Array(RepealStatusSchema)),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.String()),
        response_format: Type.Optional(Type.Union([ResponseFormatSchema, Type.Null()])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
