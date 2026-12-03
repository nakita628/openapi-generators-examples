import { t, type UnwrapSchema } from 'elysia'
import { CollectionSchema, ScoreDetailsSchema } from '../../components/schemas'

export const CollectionsModel = {
  listCollectionsQuery: t.Object({
    parent: t.Optional(t.String({ default: 'root' })),
    sort: t.Optional(t.UnionEnum(['creationDate', 'title'], { default: undefined })),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    next: t.Optional(t.String()),
    previous: t.Optional(t.String()),
  }),
  listCollectionsResponse200: t.Array(CollectionSchema),
  getCollectionParams: t.Object({ collection: t.String() }),
  getCollectionQuery: t.Object({ sharingKey: t.Optional(t.String()) }),
  editCollectionParams: t.Object({ collection: t.String() }),
  deleteCollectionParams: t.Object({ collection: t.String() }),
  listCollectionScoresParams: t.Object({ collection: t.String() }),
  listCollectionScoresQuery: t.Object({
    sharingKey: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['creationDate', 'modificationDate', 'title'], { default: undefined }),
    ),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    next: t.Optional(t.String()),
    previous: t.Optional(t.String()),
  }),
  listCollectionScoresResponse200: t.Array(ScoreDetailsSchema),
  addScoreToCollectionParams: t.Object({ collection: t.String(), score: t.String() }),
  addScoreToCollectionQuery: t.Object({ sharingKey: t.Optional(t.String()) }),
  deleteScoreFromCollectionParams: t.Object({ collection: t.String(), score: t.String() }),
  deleteScoreFromCollectionQuery: t.Object({ sharingKey: t.Optional(t.String()) }),
  untrashCollectionParams: t.Object({ collection: t.String() }),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
