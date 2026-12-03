import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BuildSchema, NeoVINSchema } from '../components'

const t = initTRPC.create()

export const decodeRouter = t.router({
  getDecodeCarEpiVinSpecs: t.procedure
    .input(
      type({
        'api_key?': 'string',
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
      }),
    )
    .output(BuildSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDecodeCarNeovinVinSpecs: t.procedure
    .input(
      type({
        'api_key?': 'string',
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
        'include_generic?': 'boolean',
        'force_decode?': 'boolean',
      }),
    )
    .output(NeoVINSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDecodeCarVinSpecs: t.procedure
    .input(
      type({
        'api_key?': 'string',
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'),
        ),
      }),
    )
    .output(BuildSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
