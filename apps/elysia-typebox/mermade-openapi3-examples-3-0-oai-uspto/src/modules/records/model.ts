import { t, type UnwrapSchema } from 'elysia'

export const RecordsModel = {
  performSearchParams: t.Object({
    version: t.String({ default: 'v1' }),
    dataset: t.String({ default: 'oa_citations' }),
  }),
  performSearchBody: t.Object({
    criteria: t.String({
      description:
        "Uses Lucene Query Syntax in the format of propertyName:value, propertyName:[num1 TO num2] and date range format: propertyName:[yyyyMMdd TO yyyyMMdd]. In the response please see the 'docs' element which has the list of record objects. Each record structure would consist of all the fields and their corresponding values.",
      default: '*:*',
    }),
    start: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Starting record number. Default value is 0.',
        default: 0,
      }),
    ),
    rows: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Specify number of rows to be returned. If you run the search with default values, in the response you will see 'numFound' attribute which will tell the number of records available in the dataset.",
        default: 100,
      }),
    ),
  }),
  performSearchResponse200: t.Array(t.Record(t.String(), t.Object({}))),
} as const

export type RecordsModel = {
  [k in keyof typeof RecordsModel]: UnwrapSchema<(typeof RecordsModel)[k]>
}
