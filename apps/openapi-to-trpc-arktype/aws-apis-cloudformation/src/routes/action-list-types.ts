import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CategorySchema, PublisherIdSchema, TypeNamePrefixSchema } from '../components'

const t = initTRPC.create()

export const ActionListTypesRouter = t.router({
  getActionListTypes: t.procedure
    .input(
      type({
        'Visibility?': "'PUBLIC' | 'PRIVATE'",
        'ProvisioningType?': "'NON_PROVISIONABLE' | 'IMMUTABLE' | 'FULLY_MUTABLE'",
        'DeprecatedStatus?': "'LIVE' | 'DEPRECATED'",
        'Type?': "'RESOURCE' | 'MODULE' | 'HOOK'",
        'Filters?': type({
          'Category?': type(CategorySchema).and(
            type('unknown').describe(
              '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
            ),
          ),
          'PublisherId?': type(PublisherIdSchema).and(
            type('unknown').describe(
              "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
            ),
          ),
          'TypeNamePrefix?': type(TypeNamePrefixSchema).and(
            type('unknown').describe('A prefix to use as a filter for results.'),
          ),
        }).describe('Filter criteria to use in determining which extensions to return.'),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: "'ListTypes'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListTypes: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'ListTypes'",
        Version: "'2010-05-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
