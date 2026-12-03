import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AttributeValueSchema,
  AttributeCategorySchema,
  AttributeCommentSchema,
  EventIdSchema,
  ObjectIdSchema,
  ObjectRelationSchema,
  ObjectTemplateIdSchema,
  ObjectRestSearchFilterSchema,
  DistributionLevelIdSchema,
  ToIDSSchema,
  UUIDSchema,
  DisableCorrelationFlagSchema,
} from '../components'

export const objectsHandler = new Hono()
  .post('/objects/restsearch', tbValidator('json', ObjectRestSearchFilterSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/objects/add/:eventId/:objectTemplateId',
    tbValidator(
      'param',
      Type.Object({
        eventId: Type.Union([EventIdSchema, UUIDSchema]),
        objectTemplateId: Type.Union([ObjectTemplateIdSchema, UUIDSchema]),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Attribute: Type.Optional(
          Type.Array(
            Type.Object({
              category: Type.Optional(AttributeCategorySchema),
              value: Type.Optional(AttributeValueSchema),
              to_ids: Type.Optional(ToIDSSchema),
              disable_correlation: Type.Optional(DisableCorrelationFlagSchema),
              distribution: Type.Optional(DistributionLevelIdSchema),
              comment: Type.Optional(AttributeCommentSchema),
              object_relation: Type.Optional(ObjectRelationSchema),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/view/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.Union([ObjectIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/objects/delete/:objectId/:hardDelete',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.Union([ObjectIdSchema, UUIDSchema]),
        hardDelete: Type.Union([Type.Literal('0'), Type.Literal('1')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
