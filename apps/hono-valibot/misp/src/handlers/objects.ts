import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        eventId: v.union([EventIdSchema, UUIDSchema]),
        objectTemplateId: v.union([ObjectTemplateIdSchema, UUIDSchema]),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Attribute: v.array(
            v.partial(
              v.object({
                category: AttributeCategorySchema,
                value: AttributeValueSchema,
                to_ids: ToIDSSchema,
                disable_correlation: DisableCorrelationFlagSchema,
                distribution: DistributionLevelIdSchema,
                comment: AttributeCommentSchema,
                object_relation: ObjectRelationSchema,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/view/:objectId',
    sValidator('param', v.object({ objectId: v.union([ObjectIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/objects/delete/:objectId/:hardDelete',
    sValidator(
      'param',
      v.object({
        objectId: v.union([ObjectIdSchema, UUIDSchema]),
        hardDelete: v.picklist(['0', '1']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
