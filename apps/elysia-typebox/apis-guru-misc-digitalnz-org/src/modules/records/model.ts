import { t, type UnwrapSchema } from 'elysia'
import { RecordSchema } from '../../components/schemas'

export const RecordsModel = {
  getRecordsByRecordIdMoreLikeThisByFormatParams: t.Object({
    record_id: t.Integer({ maximum: 9007199254740991 }),
    format: t.UnionEnum(['json', 'xml'], { default: undefined }),
  }),
  getRecordsByRecordIdMoreLikeThisByFormatQuery: t.Object({
    fields: t.Optional(t.String()),
    mlt_fields: t.Optional(t.String()),
    filtering: t.Optional(t.String()),
  }),
  getRecordsByRecordIdMoreLikeThisByFormatHeaders: t.Object({
    'authentication-token': t.Optional(t.String()),
  }),
  getRecordsByRecordIdMoreLikeThisByFormatResponse200: t.Object({
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'Current page.' }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'Requested amount of records shown per page of results.',
      }),
    ),
    records: t.Optional(t.Array(RecordSchema)),
    request_url: t.Optional(
      t.String({
        example:
          'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
        description: 'The URL of current page of results.',
      }),
    ),
    result_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1907,
        description: 'Total number of matching search results.',
      }),
    ),
  }),
  getRecordsByRecordIdMoreLikeThisByFormatResponse403: t.Object({}),
  getRecordsByRecordIdMoreLikeThisByFormatResponse404: t.Object(
    {},
    { example: { errors: 'Record with ID *record_id* was not found' } },
  ),
} as const

export type RecordsModel = {
  [k in keyof typeof RecordsModel]: UnwrapSchema<(typeof RecordsModel)[k]>
}
