import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OutcomeSchema, WorkflowsSchema } from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      type({
        folder_id: 'string',
        'trigger_type?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    )
    .output(WorkflowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsWorkflowIdStart: t.procedure
    .input(
      type({
        workflow_id: 'string',
        'type?': type("'workflow_parameters'").describe('The type of the parameters object.'),
        flow: type({
          'type?': type('string').describe('The type of the flow object.'),
          'id?': type('string').describe('The id of the flow.'),
        }).describe('The flow that will be triggered.'),
        files: type(
          type({
            'type?': type("'file'").describe('The type of the file object.'),
            'id?': type('string').describe('The id of the file.'),
          }).describe('A file the workflow should start for.'),
        )
          .array()
          .describe(
            "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          ),
        folder: type({
          'type?': type("'folder'").describe('The type of the folder object.'),
          'id?': type('string').describe('The id of the folder.'),
        }).describe('The folder object for which the workflow is configured.'),
        'outcomes?': type(OutcomeSchema)
          .array()
          .describe('A configurable outcome the workflow should complete.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
