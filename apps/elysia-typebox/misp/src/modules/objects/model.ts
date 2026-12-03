import { t, type UnwrapSchema } from 'elysia'
import {
  AttributeCategorySchema,
  AttributeCommentSchema,
  AttributeValueSchema,
  DisableCorrelationFlagSchema,
  DistributionLevelIdSchema,
  ExtendedObjectSchema,
  ObjectSchema,
  ObjectRelationSchema,
  ObjectRestSearchListSchema,
  ToIDSSchema,
} from '../../components/schemas'

export const ObjectsModel = {
  restSearchObjectsResponse200: t.Object({
    response: t.Optional(t.Array(ObjectRestSearchListSchema)),
  }),
  addObjectParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
    objectTemplateId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  addObjectBody: t.Object({
    Attribute: t.Optional(
      t.Array(
        t.Object({
          category: t.Optional(AttributeCategorySchema),
          value: t.Optional(AttributeValueSchema),
          to_ids: t.Optional(ToIDSSchema),
          disable_correlation: t.Optional(DisableCorrelationFlagSchema),
          distribution: t.Optional(DistributionLevelIdSchema),
          comment: t.Optional(AttributeCommentSchema),
          object_relation: t.Optional(ObjectRelationSchema),
        }),
      ),
    ),
  }),
  addObjectResponse200: t.Object({ Object: t.Optional(ObjectSchema) }),
  getObjectByIdParams: t.Object({
    objectId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  getObjectByIdResponse200: t.Object({ Object: t.Optional(ExtendedObjectSchema) }),
  deleteObjectParams: t.Object({
    objectId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
    hardDelete: t.UnionEnum(['0', '1'], { default: undefined }),
  }),
  deleteObjectResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Object deleted' })),
    message: t.Optional(t.String({ example: 'Object deleted' })),
    url: t.Optional(t.String({ example: '/objects/delete/1' })),
  }),
} as const

export type ObjectsModel = {
  [k in keyof typeof ObjectsModel]: UnwrapSchema<(typeof ObjectsModel)[k]>
}
