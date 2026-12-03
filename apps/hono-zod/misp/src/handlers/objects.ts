import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/objects/restsearch', sValidator('json', ObjectRestSearchFilterSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/objects/add/:eventId/:objectTemplateId',
    sValidator(
      'param',
      z.object({
        eventId: z.union([EventIdSchema, UUIDSchema]),
        objectTemplateId: z.union([ObjectTemplateIdSchema, UUIDSchema]),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Attribute: z
          .array(
            z.object({
              category: AttributeCategorySchema.exactOptional(),
              value: AttributeValueSchema.exactOptional(),
              to_ids: ToIDSSchema.exactOptional(),
              disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
              distribution: DistributionLevelIdSchema.exactOptional(),
              comment: AttributeCommentSchema.exactOptional(),
              object_relation: ObjectRelationSchema.exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/view/:objectId',
    sValidator('param', z.object({ objectId: z.union([ObjectIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/objects/delete/:objectId/:hardDelete',
    sValidator(
      'param',
      z.object({ objectId: z.union([ObjectIdSchema, UUIDSchema]), hardDelete: z.enum(['0', '1']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
