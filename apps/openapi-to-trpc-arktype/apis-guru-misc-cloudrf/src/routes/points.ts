import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  PointSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

const t = initTRPC.create()

export const pointsRouter = t.router({
  postPoints: t.procedure
    .input(
      type({
        'antenna?': AntennaSchema,
        'environment?': EnvironmentSchema,
        'model?': ModelSchema,
        'network?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('Network name/group'),
        'output?': OutputSchema,
        'points?': type(PointSchema).array(),
        'receiver?': ReceiverSchema,
        'site?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('Site name'),
        'transmitter?': TransmitterSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
