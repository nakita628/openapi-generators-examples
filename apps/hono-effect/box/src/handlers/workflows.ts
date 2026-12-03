import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OutcomeSchema } from '../components'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String,
          trigger_type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows/:workflow_id/start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literal('workflow_parameters').annotate({
              description: 'The type of the parameters object.',
              jsonSchemaExamples: ['workflow_parameters'],
            }),
          ),
          flow: Schema.Struct({
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The type of the flow object.',
                jsonSchemaExamples: ['flow'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The id of the flow.',
                jsonSchemaExamples: ['123456789'],
              }),
            ),
          }).annotate({ description: 'The flow that will be triggered.' }),
          files: Schema.Array(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literal('file').annotate({
                  description: 'The type of the file object.',
                  jsonSchemaExamples: ['file'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The id of the file.',
                  jsonSchemaExamples: ['12345678'],
                }),
              ),
            }).annotate({ description: 'A file the workflow should start for.' }),
          ).annotate({
            description:
              "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          }),
          folder: Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literal('folder').annotate({
                description: 'The type of the folder object.',
                jsonSchemaExamples: ['folder'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The id of the folder.',
                jsonSchemaExamples: ['87654321'],
              }),
            ),
          }).annotate({ description: 'The folder object for which the workflow is configured.' }),
          outcomes: Schema.optionalKey(
            Schema.Array(OutcomeSchema).annotate({
              description: 'A configurable outcome the workflow should complete.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
