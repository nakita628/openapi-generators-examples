import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagResourceResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const TagResourceRouter = t.router({
  postTagResource: t.procedure
    .input(
      type({
        ResourceArn: type('string')
          .and(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
          ),
        Tags: type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
          ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
