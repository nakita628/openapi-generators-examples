import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  FilterGroupSchema,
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
  postCrmObjects202609ObjectTypeSearch: t.procedure
    .input(
      type({
        objectType: 'string',
        after: type('string').describe(
          'A string used as a paging cursor token to retrieve results after a specific point.',
        ),
        filterGroups: type(FilterGroupSchema)
          .array()
          .describe(
            'An array of filter groups to apply to the search. Each filter group contains multiple filters that define the search criteria.',
          ),
        limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer specifying the maximum number of results to return.',
        ),
        properties: type('string[]').describe(
          'An array of strings specifying which properties of the objects should be returned in the search results.',
        ),
        'query?': type('string').describe('A string representing the search query to be applied.'),
        sorts: type('string[]').describe(
          'An array of strings indicating the sorting order of the search results.',
        ),
      }),
    )
    .output(CollectionResponseWithTotalSimplePublicObjectSchema)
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
