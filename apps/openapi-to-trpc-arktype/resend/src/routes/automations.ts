import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutomationConnectionSchema,
  AutomationRunSchema,
  AutomationSchema,
  AutomationStepSchema,
  CancelAutomationRunResponseSchema,
  CreateAutomationRequestSchema,
  CreateAutomationResponseSchema,
  DeleteAutomationResponseSchema,
  DuplicateAutomationResponseSchema,
  ListAutomationRunsResponseSchema,
  ListAutomationsResponseSchema,
  PatchAutomationResponseSchema,
  StopAutomationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const automationsRouter = t.router({
  getAutomations: t.procedure
    .input(
      type({
        'status?': "'enabled' | 'disabled'",
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListAutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomations: t.procedure
    .input(CreateAutomationRequestSchema)
    .output(CreateAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsAutomationId: t.procedure
    .input(type({ automation_id: 'string.uuid' }))
    .output(AutomationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsAutomationId: t.procedure
    .input(type({ automation_id: 'string.uuid' }))
    .output(DeleteAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationsAutomationId: t.procedure
    .input(
      type({
        automation_id: 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The name of the automation.'),
        'status?': type("'enabled' | 'disabled'").describe('The status of the automation.'),
        'steps?': type(type(AutomationStepSchema).array())
          .and(type('1 <= unknown[] <= 150'))
          .describe(
            'The steps that compose the automation workflow. Must be provided together with `connections`.',
          ),
        'connections?': type(AutomationConnectionSchema)
          .array()
          .describe(
            'The connections between steps in the automation graph. Must be provided together with `steps`.',
          ),
      }),
    )
    .output(PatchAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationsAutomationIdDuplicate: t.procedure
    .input(type({ automation_id: 'string.uuid' }))
    .output(DuplicateAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationsAutomationIdStop: t.procedure
    .input(type({ automation_id: 'string.uuid' }))
    .output(StopAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsAutomationIdRuns: t.procedure
    .input(
      type({
        automation_id: 'string.uuid',
        'status?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListAutomationRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsAutomationIdRunsRunId: t.procedure
    .input(type({ automation_id: 'string.uuid', run_id: 'string.uuid' }))
    .output(AutomationRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationsAutomationIdRunsRunIdCancel: t.procedure
    .input(type({ automation_id: 'string.uuid', run_id: 'string.uuid' }))
    .output(CancelAutomationRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
