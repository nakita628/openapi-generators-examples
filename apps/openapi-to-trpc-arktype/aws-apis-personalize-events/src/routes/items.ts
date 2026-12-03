import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ItemSchema } from '../components'

const t = initTRPC.create()

export const itemsRouter = t.router({
  postItems: t.procedure
    .input(
      type({
        datasetArn: type('string')
          .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
          ),
        items: type(type(ItemSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('A list of item data.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
