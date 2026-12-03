import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeletedIssueTriggerResponseSchema,
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerChannelsSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerPaginatedResultSchema,
  IssueTriggerSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTypeSchema,
  OperatorsSchema,
} from '../components'

const t = initTRPC.create()

export const issueTriggersRouter = t.router({
  getIssueTriggers: t.procedure
    .input(
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Filter by issue trigger name'),
        'type?': type(IssueTypeSchema).or(type(IssueTypeSchema).array()),
        'disabled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Date when the issue trigger was disabled'),
        'order_by?': type("'created_at' | 'type'")
          .or(type(type("'created_at' | 'type'").array()).and(type('unknown[] == 2')))
          .describe('Sort key(s)'),
        'dir?': type("'asc' | 'desc'")
          .or(type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')))
          .describe('Sort direction(s)'),
        'limit?': type('number.integer >= 0 & number.integer <= 255').describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
      }),
    )
    .output(IssueTriggerPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggers: t.procedure
    .input(
      type({
        type: IssueTypeSchema,
        'configs?': type(
          type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
        )
          .or(IssueTriggerBackpressureConfigsSchema)
          .describe('Configuration object for the specific issue type selected'),
        channels: IssueTriggerChannelsSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Required unique name to use as reference when using the API'),
        '+': 'reject',
      }),
    )
    .output(IssueTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueTriggers: t.procedure
    .input(
      type({
        type: IssueTypeSchema,
        'configs?': type(
          type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
        )
          .or(IssueTriggerBackpressureConfigsSchema)
          .describe('Configuration object for the specific issue type selected'),
        channels: IssueTriggerChannelsSchema,
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Optional unique name to use as reference when using the API'),
        '+': 'reject',
      }),
    )
    .output(IssueTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueTriggersId: t.procedure
    .input(type({ id: type('string').describe('Issue trigger ID') }))
    .output(IssueTriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersId: t.procedure
    .input(
      type({
        id: type('string').describe('Issue trigger ID'),
        'configs?': type(
          type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
        )
          .or(IssueTriggerBackpressureConfigsSchema)
          .describe('Configuration object for the specific issue type selected'),
        'channels?': IssueTriggerChannelsSchema,
        'disabled_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Date when the issue trigger was disabled'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Optional unique name to use as reference when using the API'),
      }),
    )
    .output(IssueTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueTriggersId: t.procedure
    .input(type({ id: type('string').describe('Issue trigger ID') }))
    .output(DeletedIssueTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersIdDisable: t.procedure
    .input(type({ id: type('string').describe('Issue trigger ID') }))
    .output(IssueTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueTriggersIdEnable: t.procedure
    .input(type({ id: type('string').describe('Issue trigger ID') }))
    .output(IssueTriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
