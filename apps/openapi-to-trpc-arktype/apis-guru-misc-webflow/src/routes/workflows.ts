import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  PostWorkflowsSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionsSchema,
  WorkflowSchema,
  WorkflowsSchema,
} from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(type({ 'nextToken?': 'string', 'maxResults?': 'string' }))
    .output(WorkflowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflows: t.procedure
    .input(PostWorkflowsSchema)
    .output(WorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflows: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowId: t.procedure
    .input(type({ workflowId: 'string' }))
    .output(WorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowId: t.procedure
    .input(type({ workflowId: 'string' }))
    .output(WorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowId: t.procedure
    .input(type({ workflowId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowId: t.procedure
    .input(
      type({
        workflowId: 'string',
        'completedConfig?': type({
          'environment?': type({ '[string]': 'string' }),
          'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
          imageUrl: 'string',
          'secretId?': type('string').and(/^las:secret:[a-f0-9]{32}$/),
          '+': 'reject',
        }),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'errorConfig?': type({
          'email?': type('string').and(
            /^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/,
          ),
          'manualRetry?': 'boolean',
          '+': 'reject',
        }),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(WorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExecutions: t.procedure
    .input(
      type({
        'fromStartTime?': 'string',
        'toStartTime?': 'string',
        workflowId: 'string',
        'nextToken?': 'string',
        'order?': 'string',
        'status?': 'string',
        'maxResults?': 'string',
        'sortBy?': 'string',
      }),
    )
    .output(WorkflowExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsWorkflowIdExecutions: t.procedure
    .input(type({ workflowId: 'string', input: type({}) }))
    .output(WorkflowExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowIdExecutions: t.procedure
    .input(type({ workflowId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(type({ executionId: 'string', workflowId: 'string' }))
    .output(WorkflowExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(type({ executionId: 'string', workflowId: 'string' }))
    .output(WorkflowExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(type({ executionId: 'string', workflowId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(
      type({
        executionId: 'string',
        workflowId: 'string',
        nextTransitionId: type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
          type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
        ),
      }),
    )
    .output(WorkflowExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
