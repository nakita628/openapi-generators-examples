import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinkageSchema, PutTasksRequestSchema, TaskSchema, WorkflowSchema } from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      type({
        'callout_trigger?': 'boolean',
        'interval?': 'string',
        'name?': 'string',
        'ondemand_trigger?': 'boolean',
        'scheduled_trigger?': 'boolean',
        'page?': 'number.integer',
        'page_length?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsImport: t.procedure
    .input(
      type({
        'linkages?': type(LinkageSchema).array(),
        'tasks?': type(TaskSchema).array(),
        'workflow?': WorkflowSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsMetricsJson: t.procedure
    .input(
      type({
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        metrics: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsTasks: t.procedure
    .input(
      type({
        'id?': 'string',
        'name?': 'string',
        'instance?': 'boolean',
        'action_type?': 'string',
        'object?': 'string',
        'object_id?': 'string',
        'call_type?': 'string',
        'workflow_id?': 'string',
        'tags?': 'string',
        'page?': 'number.integer',
        'page_length?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkflowsTasksBatchUpdate: t.procedure.input(PutTasksRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkflowsTasksTaskId: t.procedure.input(type({ task_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkflowsTasksTaskIdRerun: t.procedure.input(type({ task_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkflowsWorkflowId: t.procedure.input(type({ workflow_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWorkflowsWorkflowId: t.procedure.input(type({ workflow_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWorkflowsWorkflowId: t.procedure
    .input(
      type({
        workflow_id: 'string',
        'callout_trigger?': type('boolean').describe(
          'If true, the workflow will run upon an API callout. This field must be `true` for integrating with the Configurable Payment Retry feature or the Collections Window feature in Collect.\n',
        ),
        'description?': type('string').describe('The description of the workflow defintion\n'),
        'interval?': type('string').describe(
          'The cron expression for workflows with scheduled_trigger as `true`\n',
        ),
        'name?': type('string').describe('The name of the workflow definition\n'),
        'ondemand_trigger?': type('boolean').describe(
          'If true, the workflow will run when manually initiated.\n',
        ),
        'priority?': type('string').describe(
          'Can be `High`, `Medium`, or `Low`. Higher-priority workflows take precedence over lower-priority workflows. When a workflow of higher priority is initiated, it will be placed ahead of lower-priority workflows that are running. Depending on the available resources, lower-priority workflows may be paused until resources are released.\n',
        ),
        'scheduled_trigger?': type('boolean').describe(
          'If true, the workflow will run based on the configured schedule with the interval field.\n',
        ),
        'status?': type('string').describe(
          'Can be `Active` or `Inactive`. Active workfow definitions run like normal. Inactive workflow definitions cannot be run.\n',
        ),
        'timezone?': type('string').describe(
          'The timezone that corresponds with the cron expression in the interval field. See the [list of accepted timezone values](https://docs.google.com/spreadsheets/d/1skhepi-q5l9LyaMUPZjU_V9gzTphNMqNyV6ST5mygEo/edit?usp=sharing).\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExport: t.procedure
    .input(type({ workflow_id: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsWorkflowIdRun: t.procedure
    .input(type({ workflow_id: 'number.integer', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
