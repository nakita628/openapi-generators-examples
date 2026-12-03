import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttributeCategorySchema,
  AttributeCommentSchema,
  AttributeValueSchema,
  DisableCorrelationFlagSchema,
  DistributionLevelIdSchema,
  EventIdSchema,
  ExtendedObjectSchema,
  ObjectIdSchema,
  ObjectRelationSchema,
  ObjectRestSearchFilterSchema,
  ObjectRestSearchListSchema,
  ObjectSchema,
  ObjectTemplateIdSchema,
  ToIDSSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const objectsRouter = t.router({
  postObjectsRestsearch: t.procedure
    .input(ObjectRestSearchFilterSchema)
    .output(type({ 'response?': type(ObjectRestSearchListSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObjectsAddEventIdObjectTemplateId: t.procedure
    .input(
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        objectTemplateId: type(ObjectTemplateIdSchema).or(UUIDSchema),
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
    )
    .output(type({ 'Object?': ObjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObjectsViewObjectId: t.procedure
    .input(type({ objectId: type(ObjectIdSchema).or(UUIDSchema) }))
    .output(type({ 'Object?': ExtendedObjectSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObjectsDeleteObjectIdHardDelete: t.procedure
    .input(type({ objectId: type(ObjectIdSchema).or(UUIDSchema), hardDelete: "'0' | '1'" }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
