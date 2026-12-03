import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChangeSchema, StartChangeSetResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const StartChangeSetRouter = t.router({
  postStartChangeSet: t.procedure
    .input(
      type({
        Catalog: type('string')
          .and(/^[a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          ),
        ChangeSet: type(type(ChangeSchema).array())
          .and(type('1 <= unknown[] <= 20'))
          .describe('Array of <code>change</code> object.'),
        'ChangeSetName?': type('string')
          .and(/^[\w\s+=.:@-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[!-~]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A unique token to identify the request to ensure idempotency.'),
        'ChangeSetTags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
          ),
      }),
    )
    .output(StartChangeSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
