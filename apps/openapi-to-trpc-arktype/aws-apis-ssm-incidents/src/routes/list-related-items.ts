import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListRelatedItemsOutputSchema } from '../components'

const t = initTRPC.create()

export const listRelatedItemsRouter = t.router({
  postListRelatedItems: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        incidentRecordArn: type('string')
          .and(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the incident record containing the listed related items.',
          ),
      }),
    )
    .output(ListRelatedItemsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
