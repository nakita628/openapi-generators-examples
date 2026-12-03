import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddWorkflowRequestSchema,
  GetAllWorkflowsResponseSchema,
  SetWorkflowRequestSchema,
} from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure.output(GetAllWorkflowsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkflows: t.procedure.input(AddWorkflowRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkflowsSet: t.procedure.input(SetWorkflowRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putWorkflowsWorkflow: t.procedure
    .input(
      type({
        workflow: 'string',
        action: 'string',
        'active?': 'boolean',
        input: 'string',
        name: 'string',
        'trigger?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflow: t.procedure.input(type({ workflow: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
