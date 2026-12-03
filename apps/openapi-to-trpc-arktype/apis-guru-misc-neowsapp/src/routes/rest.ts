import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  NearEarthObjectListSchema,
  NearEarthObjectSchema,
  SentryImpactRiskObjectSchema,
  SentryObjectPagingDtoSchema,
  StatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const restRouter = t.router({
  getRestV1Feed: t.procedure
    .input(type({ 'start_date?': 'string', 'end_date?': 'string', 'detailed?': 'boolean' }))
    .output(NearEarthObjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1FeedToday: t.procedure
    .input(type({ 'detailed?': 'boolean' }))
    .output(NearEarthObjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoBrowse: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(NearEarthObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoSentry: t.procedure
    .input(
      type({
        'is_active?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SentryObjectPagingDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoSentryAsteroidId: t.procedure
    .input(type({ asteroid_id: 'string' }))
    .output(SentryImpactRiskObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoAsteroidId: t.procedure
    .input(type({ asteroid_id: 'string' }))
    .output(NearEarthObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1Stats: t.procedure.output(StatisticsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
