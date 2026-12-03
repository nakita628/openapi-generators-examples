import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchResponseSimplePublicObjectSchema,
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  SimplePublicObjectIdSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjects202609ObjectType: t.procedure
    .input(
      type({
        objectType: 'string',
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
  postCrmObjects202609ObjectTypeBatchRead: t.procedure
    .input(
      type({
        objectType: 'string',
        'archived?': 'boolean',
        'idProperty?': type('string').describe(
          'A string representing the name of a property whose values are unique for this object type. This property is used to identify objects uniquely.',
        ),
        inputs: type(SimplePublicObjectIdSchema)
          .array()
          .describe(
            "An array of SimplePublicObjectId objects, each containing an 'id' field that specifies the internal ID of an object to be read.",
          ),
        properties: type('string[]').describe(
          'An array of strings representing the properties to be returned for each object. If a specified property is not present on the requested object(s), it will be ignored.',
        ),
        propertiesWithHistory: type('string[]').describe(
          'An array of strings representing the properties to be returned along with their history of previous values. If a specified property is not present on the requested object(s), it will be ignored.',
        ),
      }),
    )
    .output(BatchResponseSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      type({
        objectId: 'string',
        objectType: 'string',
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
})
