import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationSpecSchema,
  BatchInputSimplePublicObjectBatchInputForCreateSchema,
  BatchInputSimplePublicObjectBatchInputSchema,
  BatchInputSimplePublicObjectBatchInputUpsertSchema,
  BatchInputSimplePublicObjectIdSchema,
  BatchResponsePublicDefaultAssociationSchema,
  BatchResponseSimplePublicObjectSchema,
  BatchResponseSimplePublicUpsertObjectSchema,
  CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  LabelsBetweenObjectPairSchema,
  PublicGdprDeleteInputSchema,
  PublicMergeInputSchema,
  PublicObjectSearchRequestSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectInputForCreateSchema,
  SimplePublicObjectSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjects202609Subscriptions: t.procedure
    .input(
      type({
        'after?': 'string',
        'archived?': 'boolean',
        'associations?': 'string[]',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'properties?': 'string[]',
        'propertiesWithHistory?': 'string[]',
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609Subscriptions: t.procedure
    .input(SimplePublicObjectInputForCreateSchema)
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609SubscriptionsBatchArchive: t.procedure
    .input(BatchInputSimplePublicObjectIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609SubscriptionsBatchCreate: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputForCreateSchema)
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609SubscriptionsBatchRead: t.procedure
    .input(
      type({
        'archived?': 'boolean',
        'idProperty?': type('string').describe(
          'A string representing the name of a property whose values are unique for this object type. This is optional and can be used to identify objects by a unique property value instead of the internal ID.',
        ),
        inputs: type(SimplePublicObjectIdSchema)
          .array()
          .describe(
            'An array of SimplePublicObjectId objects, each containing an ID of the object to be read. These IDs are used to identify the objects for which the properties and historical values are requested.',
          ),
        properties: type('string[]').describe(
          'An array of strings representing the properties to be returned for each object. If any specified properties are not present on the requested objects, they will be ignored.',
        ),
        propertiesWithHistory: type('string[]').describe(
          'An array of strings representing the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored.',
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609SubscriptionsBatchUpdate: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputSchema)
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609SubscriptionsBatchUpsert: t.procedure
    .input(BatchInputSimplePublicObjectBatchInputUpsertSchema)
    .output(BatchResponseSimplePublicUpsertObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609SubscriptionsGdprDelete: t.procedure
    .input(PublicGdprDeleteInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609SubscriptionsMerge: t.procedure
    .input(PublicMergeInputSchema)
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609SubscriptionsSearch: t.procedure
    .input(PublicObjectSearchRequestSchema)
    .output(CollectionResponseWithTotalSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609SubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/.+/),
        'archived?': 'boolean',
        'associations?': 'string[]',
        'idProperty?': 'string',
        'properties?': 'string[]',
        'propertiesWithHistory?': 'string[]',
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609SubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: type('string').and(/.+/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjects202609SubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/.+/),
        'idProperty?': 'string',
        properties: type({ '[string]': 'string' }).describe(
          "An object containing key-value pairs where each key is a property name and each value is the property's new value. All provided properties will be updated on the object.",
        ),
      }),
    )
    .output(SimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609SubscriptionsSubscriptionIdAssociationsToObjectType: t.procedure
    .input(
      type({
        subscriptionId: type('string').and(/.+/),
        toObjectType: 'string',
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponseMultiAssociatedObjectWithLabelForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId:
    t.procedure
      .input(
        type({
          fromObjectId: 'string',
          fromObjectType: 'string',
          toObjectId: 'string',
          toObjectType: 'string',
        }),
      )
      .output(BatchResponsePublicDefaultAssociationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        objectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
        body: type(AssociationSpecSchema).array(),
      }),
    )
    .output(LabelsBetweenObjectPairSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        objectType: 'string',
        toObjectId: 'string',
        toObjectType: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
