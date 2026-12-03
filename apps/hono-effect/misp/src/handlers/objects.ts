import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .post(
    '/objects/restsearch',
    sValidator('json', Schema.toStandardSchemaV1(ObjectRestSearchFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/add/:eventId/:objectTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Union([EventIdSchema, UUIDSchema]),
          objectTemplateId: Schema.Union([ObjectTemplateIdSchema, UUIDSchema]),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attribute: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                category: Schema.optionalKey(AttributeCategorySchema),
                value: Schema.optionalKey(AttributeValueSchema),
                to_ids: Schema.optionalKey(ToIDSSchema),
                disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
                distribution: Schema.optionalKey(DistributionLevelIdSchema),
                comment: Schema.optionalKey(AttributeCommentSchema),
                object_relation: Schema.optionalKey(ObjectRelationSchema),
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.Union([ObjectIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/objects/delete/:objectId/:hardDelete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.Union([ObjectIdSchema, UUIDSchema]),
          hardDelete: Schema.Literals(['0', '1']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
