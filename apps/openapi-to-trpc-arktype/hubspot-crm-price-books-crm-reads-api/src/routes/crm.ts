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
          'A string representing the name of a property whose values are unique for this object type.',
        ),
        inputs: type(SimplePublicObjectIdSchema)
          .array()
          .describe(
            'An array of SimplePublicObjectId objects, each containing an ID of a CRM object to be read.',
          ),
        properties: type('string[]').describe(
          'An array of strings representing the properties to be returned in the response. If any specified properties are not present on the requested objects, they will be ignored.',
        ),
        propertiesWithHistory: type('string[]').describe(
          'An array of strings representing the properties to be returned along with their history of previous values. If any specified properties are not present on the requested objects, they will be ignored. Using this parameter may reduce the maximum number of objects that can be read in a single request.',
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
