import { t, type UnwrapSchema } from 'elysia'
import { ArtifactReferenceSchema } from '../../components/schemas'

export const IdsModel = {
  getContentByGlobalIdParams: t.Object({
    globalId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContentByGlobalIdQuery: t.Object({ dereference: t.Optional(t.Boolean()) }),
  referencesByContentHashParams: t.Object({ contentHash: t.String() }),
  referencesByContentHashResponse200: t.Array(ArtifactReferenceSchema),
  referencesByContentIdParams: t.Object({
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  referencesByContentIdResponse200: t.Array(ArtifactReferenceSchema),
  referencesByGlobalIdParams: t.Object({
    globalId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  referencesByGlobalIdQuery: t.Object({
    refType: t.Optional(
      t.UnionEnum(['OUTBOUND', 'INBOUND'], {
        example: '"INBOUND"',
        description: '',
        default: undefined,
      }),
    ),
  }),
  referencesByGlobalIdResponse200: t.Array(ArtifactReferenceSchema),
  getContentByIdParams: t.Object({
    contentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContentByHashParams: t.Object({ contentHash: t.String() }),
} as const

export type IdsModel = { [k in keyof typeof IdsModel]: UnwrapSchema<(typeof IdsModel)[k]> }
