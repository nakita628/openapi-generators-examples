import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AmendmentTypeSchema,
  CategoryCdSchema,
  CurrentRevisionStatusSchema,
  ErrorInfoSchema,
  LawRevisionsResponseSchema,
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

export const lawRevisionsHandler = new Hono().get(
  '/law_revisions/:law_id_or_num',
  describeRoute({
    tags: ['laws-api'],
    summary: '法令履歴一覧取得API',
    operationId: 'get-revisions',
    description:
      '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）又は法令番号（`law_num`）を指定必須として、指定した法令の改正履歴が返却されます。<br>\n> &nbsp;&nbsp;改正履歴は`revisions`配下に格納されており、上から法令履歴ID（`law_revision_id`）が新しい順で改正履歴が返却されます。<br>\n> &nbsp;&nbsp;指定任意のパラメータと組み合わせることで、返却データを絞り込むことができます。<br>\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントで返却されるデータの解説は以下のとおりです。<br>\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しない法令データが格納されます。\n\n> * `revisions`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存する法令データが格納されます。<br>\n',
    responses: {
      '200': {
        description: '200 リクエスト処理、レスポンス処理が正しく行えた時',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LawRevisionsResponseSchema)),
            examples: { 'Example 1': { $ref: '#/components/examples/example_law_revisions_json' } },
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(LawRevisionsResponseSchema)),
            examples: { 'Example 2': { $ref: '#/components/examples/example_law_revisions_xml' } },
          },
        },
      },
      '400': {
        description: '400 Bad Request API クライアント側の問題によるエラー発生時',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_law_revisions_400error_json' },
            },
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_law_revisions_400error_xml' },
            },
          },
        },
      },
      '500': {
        description: '500 Internal Server Error サーバ内処理でエラー発生時',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 1': { $ref: '#/components/examples/example_law_revisions_500error_json' },
            },
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(ErrorInfoSchema)),
            examples: {
              'Example 2': { $ref: '#/components/examples/example_law_revisions_500error_xml' },
            },
          },
        },
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ law_id_or_num: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        law_title: Type.Optional(Type.String()),
        law_title_kana: Type.Optional(Type.String()),
        amendment_date_from: Type.Optional(Type.String({ format: 'date' })),
        amendment_date_to: Type.Optional(Type.String({ format: 'date' })),
        amendment_law_id: Type.Optional(Type.String()),
        amendment_law_num: Type.Optional(Type.String()),
        amendment_law_title: Type.Optional(Type.String()),
        amendment_law_title_kana: Type.Optional(Type.String()),
        amendment_promulgate_date_from: Type.Optional(Type.String({ format: 'date' })),
        amendment_promulgate_date_to: Type.Optional(Type.String({ format: 'date' })),
        amendment_type: Type.Optional(Type.Array(AmendmentTypeSchema)),
        category_cd: Type.Optional(Type.Array(CategoryCdSchema)),
        current_revision_status: Type.Optional(Type.Array(CurrentRevisionStatusSchema)),
        mission: Type.Optional(Type.Array(MissionSchema)),
        remain_in_force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        repeal_date_from: Type.Optional(Type.String({ format: 'date' })),
        repeal_date_to: Type.Optional(Type.String({ format: 'date' })),
        repeal_status: Type.Optional(Type.Array(RepealStatusSchema)),
        updated_from: Type.Optional(Type.String({ format: 'date' })),
        updated_to: Type.Optional(Type.String({ format: 'date' })),
        response_format: Type.Optional(Type.Union([ResponseFormatSchema, Type.Null()])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
