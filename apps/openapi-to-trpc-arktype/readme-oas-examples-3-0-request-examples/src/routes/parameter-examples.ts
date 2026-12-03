import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const parameterExamplesRouter = t.router({
  getParameterExamplesParam1Param2: t.procedure
    .input(type({ param1: 'string', param2: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putParameterExamplesParam1Param2: t.procedure
    .input(
      type({
        param1: 'string',
        param2: 'string',
        'id?': 'number',
        'email?': 'string',
        'name?': 'string',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchParameterExamplesParam1Param2: t.procedure
    .input(
      type({
        param1: 'string',
        param2: 'string',
        'param3?': 'string',
        'param4?': 'string',
        'id?': 'number',
        'email?': 'string',
        'name?': 'string',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
