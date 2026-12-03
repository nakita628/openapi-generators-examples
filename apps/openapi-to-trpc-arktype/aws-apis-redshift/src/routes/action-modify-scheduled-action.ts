import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PauseClusterMessageSchema,
  ResizeClusterMessageSchema,
  ResumeClusterMessageSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyScheduledActionRouter = t.router({
  getActionModifyScheduledAction: t.procedure
    .input(
      type({
        ScheduledActionName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TargetAction?': type({
          'ResizeCluster?': type(ResizeClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>ResizeCluster</code> API operation. ',
            ),
          ),
          'PauseCluster?': type(PauseClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>PauseCluster</code> API operation. ',
            ),
          ),
          'ResumeCluster?': type(ResumeClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>ResumeCluster</code> API operation. ',
            ),
          ),
        }).describe(
          'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
        ),
        'Schedule?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'IamRole?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ScheduledActionDescription?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'StartTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'EndTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Enable?': 'boolean',
        Action: "'ModifyScheduledAction'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyScheduledAction: t.procedure
    .input(type({ Action: "'ModifyScheduledAction'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
