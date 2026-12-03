import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FilterSchema,
  ListChangeSetsResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const ListChangeSetsRouter = t.router({
  postListChangeSets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Catalog: type('string')
          .and(/^[a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          ),
        'FilterList?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 8'))
          .describe('An array of filter objects.'),
        'Sort?': type({
          'SortBy?': type(SortBySchema).and(
            type('unknown').describe(
              '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
            ),
          ),
          'SortOrder?': type(SortOrderSchema).and(
            type('unknown').describe(
              'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
            ),
          ),
        }).describe(
          'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
        ),
      }),
    )
    .output(ListChangeSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
