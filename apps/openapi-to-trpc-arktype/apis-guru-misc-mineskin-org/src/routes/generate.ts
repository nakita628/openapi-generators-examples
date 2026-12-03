import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenerateOptionsSchema, SkinInfoSchema } from '../components'

const t = initTRPC.create()

export const generateRouter = t.router({
  postGenerateUpload: t.procedure
    .output(
      type(SkinInfoSchema).and(type({ 'duplicate?': 'boolean', 'nextRequest?': 'number.integer' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGenerateUrl: t.procedure
    .input(type(GenerateOptionsSchema).and(type({ 'url?': 'string' })))
    .output(
      type(SkinInfoSchema).and(type({ 'duplicate?': 'boolean', 'nextRequest?': 'number.integer' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGenerateUser: t.procedure
    .input(
      type(GenerateOptionsSchema).and(
        type({
          'uuid?': type('string')
            .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
            .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        }),
      ),
    )
    .output(
      type(SkinInfoSchema).and(type({ 'duplicate?': 'boolean', 'nextRequest?': 'number.integer' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
