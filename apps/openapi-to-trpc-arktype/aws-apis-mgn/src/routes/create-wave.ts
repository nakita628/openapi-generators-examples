import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagValueSchema, WaveSchema } from '../components'

const t = initTRPC.create()

export const CreateWaveRouter = t.router({
  postCreateWave: t.procedure
    .input(
      type({
        'description?': type('string')
          .and(/^[^\x00]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
          .describe('Wave description.'),
        name: type('string')
          .and(/^[^\s\x00]( *[^\s\x00])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Wave name.'),
        'tags?': type({ '[string]': TagValueSchema }).describe('Wave tags.'),
      }),
    )
    .output(WaveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
