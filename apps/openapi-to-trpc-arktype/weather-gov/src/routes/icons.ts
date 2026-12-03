import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JsonLdContextSchema } from '../components'

const t = initTRPC.create()

export const iconsRouter = t.router({
  getIconsSetTimeOfDayFirst: t.procedure
    .input(
      type({
        set: 'string',
        timeOfDay: 'string',
        first: 'string',
        'size?': "'small' | 'medium' | 'large' | number.integer >= 10 & number.integer <= 500",
        'fontsize?': 'number.integer >= 2 & number.integer <= 24',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIconsSetTimeOfDayFirstSecond: t.procedure
    .input(
      type({
        set: 'string',
        timeOfDay: 'string',
        first: 'string',
        second: 'string',
        'size?': "'small' | 'medium' | 'large' | number.integer >= 10 & number.integer <= 500",
        'fontsize?': 'number.integer >= 2 & number.integer <= 24',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIcons: t.procedure
    .output(
      type({
        '@context?': JsonLdContextSchema,
        icons: type({ '[string]': type({ description: 'string', '+': 'reject' }) }),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
