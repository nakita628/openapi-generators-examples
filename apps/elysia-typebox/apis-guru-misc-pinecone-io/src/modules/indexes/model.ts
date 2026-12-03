import { t, type UnwrapSchema } from 'elysia'

export const IndexesModel = {
  describe_indexParams: t.Object({
    indexName: t.String({
      minLength: 1,
      maxLength: 45,
      example: 'example',
      description: 'The unique name of an index.',
    }),
  }),
  delete_indexParams: t.Object({
    indexName: t.String({
      minLength: 1,
      maxLength: 45,
      example: 'example',
      description: 'The unique name of an index.',
    }),
  }),
  configure_indexParams: t.Object({
    indexName: t.String({
      minLength: 1,
      maxLength: 45,
      example: 'example',
      description: 'The unique name of an index.',
    }),
  }),
} as const

export type IndexesModel = {
  [k in keyof typeof IndexesModel]: UnwrapSchema<(typeof IndexesModel)[k]>
}
