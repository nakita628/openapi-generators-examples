import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceNameSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPutCompositeAlarmRouter = t.router({
  getActionPutCompositeAlarm: t.procedure
    .input(
      type({
        'ActionsEnabled?': 'boolean',
        'AlarmActions?': type(type(ResourceNameSchema).array()).and(type('unknown[] <= 5')),
        'AlarmDescription?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        AlarmName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        AlarmRule: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'),
          ),
        'InsufficientDataActions?': type(type(ResourceNameSchema).array()).and(
          type('unknown[] <= 5'),
        ),
        'OKActions?': type(type(ResourceNameSchema).array()).and(type('unknown[] <= 5')),
        'Tags?': type(TagSchema).array(),
        'ActionsSuppressor?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'ActionsSuppressorWaitPeriod?': 'number.integer',
        'ActionsSuppressorExtensionPeriod?': 'number.integer',
        Action: "'PutCompositeAlarm'",
        Version: "'2010-08-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutCompositeAlarm: t.procedure
    .input(type({ Action: "'PutCompositeAlarm'", Version: "'2010-08-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
