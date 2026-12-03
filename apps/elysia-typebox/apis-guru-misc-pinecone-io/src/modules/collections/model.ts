import { t, type UnwrapSchema } from 'elysia'

export const CollectionsModel = {
  describe_collectionParams: t.Object({
    collectionName: t.String({
      example: 'example',
      description: 'The unique name of a collection.',
    }),
  }),
  delete_collectionParams: t.Object({
    collectionName: t.String({
      example: 'example',
      description: 'The unique name of a collection.',
    }),
  }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
