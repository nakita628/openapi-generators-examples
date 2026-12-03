import { t, type UnwrapSchema } from 'elysia'
import { ArtifactReferenceSchema } from '../../components/schemas'

export const IdsModel = {
  getContentByHashParams: t.Object({ contentHash: t.String() }),
  referencesByContentHashParams: t.Object({ contentHash: t.String() }),
  referencesByContentHashResponse200: t.Array(ArtifactReferenceSchema),
  getContentByIdParams: t.Object({
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  referencesByContentIdParams: t.Object({
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  referencesByContentIdResponse200: t.Array(ArtifactReferenceSchema),
  getContentByGlobalIdParams: t.Object({
    globalId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContentByGlobalIdQuery: t.Object({ dereference: t.Optional(t.Boolean()) }),
  referencesByGlobalIdParams: t.Object({
    globalId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  referencesByGlobalIdResponse200: t.Array(ArtifactReferenceSchema),
} as const

export type IdsModel = { [k in keyof typeof IdsModel]: UnwrapSchema<(typeof IdsModel)[k]> }
