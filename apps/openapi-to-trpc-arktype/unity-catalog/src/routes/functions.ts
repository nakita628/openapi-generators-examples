import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateFunctionRequestSchema,
  FunctionInfoSchema,
  ListFunctionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const functionsRouter = t.router({
  getFunctions: t.procedure
    .input(
      type({
        catalog_name: 'string',
        schema_name: 'string',
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        'page_token?': 'string',
        'include_browse?': 'boolean',
      }),
    )
    .output(ListFunctionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctions: t.procedure
    .input(CreateFunctionRequestSchema)
    .output(FunctionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsName: t.procedure
    .input(type({ name: 'string', 'include_browse?': 'boolean' }))
    .output(FunctionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsName: t.procedure
    .input(type({ name: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFunctionsName: t.procedure
    .input(
      type({
        name: 'string',
        owner: type('string').describe(
          'Username of the new owner. Only a metastore admin can transfer a function to another user.',
        ),
      }),
    )
    .output(FunctionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
