import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeyParamSchema,
  FilterParamSchema,
  PafPostcodeSchema,
  PageParamSchema,
  PostcodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const postcodesRouter = t.router({
  getPostcodesPostcode: t.procedure
    .input(
      type({
        postcode: PafPostcodeSchema,
        'api_key?': ApiKeyParamSchema,
        'filter?': FilterParamSchema,
        'page?': PageParamSchema,
      }),
    )
    .output(PostcodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
