import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { WorkflowsSchema } from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String,
          trigger_type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsWorkflowIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_id: Schema.String,
          files: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The id of the file',
                  jsonSchemaExamples: ['12345678'],
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('file').annotate({
                  description: 'The type of the file object',
                  jsonSchemaExamples: ['file'],
                }),
              ),
            }).annotate({ description: 'A file the workflow should start for' }),
          ).annotate({
            description:
              "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          }),
          flow: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The id of the flow',
                jsonSchemaExamples: ['123456789'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The type of the flow object',
                jsonSchemaExamples: ['flow'],
              }),
            ),
          }).annotate({ description: 'The flow that will be triggered' }),
          folder: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The id of the folder',
                jsonSchemaExamples: ['87654321'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literal('folder').annotate({
                description: 'The type of the folder object',
                jsonSchemaExamples: ['folder'],
              }),
            ),
          }).annotate({ description: 'The folder object for which the workflow is configured.' }),
          outcomes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The id of the outcome',
                    jsonSchemaExamples: ['890375782'],
                  }),
                ),
                parameter: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
                    jsonSchemaExamples: ['placeholder'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literal('outcome').annotate({
                    description: 'The type of the outcome object',
                    jsonSchemaExamples: ['outcome'],
                  }),
                ),
              }).annotate({
                description:
                  'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
              }),
            ).annotate({
              description: 'A list of outcomes required to be configured at start time.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('workflow_parameters').annotate({
              description: 'The type of the parameters object',
              jsonSchemaExamples: ['workflow_parameters'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
