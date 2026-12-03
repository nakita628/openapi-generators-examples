import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        objectTemplateId: type(ObjectTemplateIdSchema).or(UUIDSchema),
      }),
    ),
    sValidator(
      'json',
      type({
        'Attribute?': type(
          type({
            'category?': AttributeCategorySchema,
            'value?': AttributeValueSchema,
            'to_ids?': ToIDSSchema,
            'disable_correlation?': DisableCorrelationFlagSchema,
            'distribution?': DistributionLevelIdSchema,
            'comment?': AttributeCommentSchema,
            'object_relation?': ObjectRelationSchema,
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/view/:objectId',
    sValidator('param', type({ objectId: type(ObjectIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/objects/delete/:objectId/:hardDelete',
    sValidator(
      'param',
      type({ objectId: type(ObjectIdSchema).or(UUIDSchema), hardDelete: "'0' | '1'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
