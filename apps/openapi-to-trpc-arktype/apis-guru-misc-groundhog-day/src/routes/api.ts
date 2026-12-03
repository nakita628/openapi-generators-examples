import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GroundhogSchema, PredictionSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1: t.procedure
    .output(
      type({
        '_links?': type({
          'groundhog?': type({ href: 'string' }),
          'groundhogs?': type({ href: 'string' }),
          'predictions?': type({ href: 'string' }),
          'self?': type({ href: 'string' }),
          'spec?': type({ href: 'string' }),
        }),
        message: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Groundhogs: t.procedure
    .input(type({ 'country?': 'string', 'isGroundhog?': "'1' | '0' | 'true' | 'false'" }))
    .output(type({ 'groundhogs?': type(GroundhogSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroundhogsSlug: t.procedure
    .input(type({ slug: 'string' }))
    .output(type({ 'groundhog?': GroundhogSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Predictions: t.procedure
    .input(type({ 'year?': 'number.integer >= 1886' }))
    .output(type({ 'predictions?': type(PredictionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spec: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
