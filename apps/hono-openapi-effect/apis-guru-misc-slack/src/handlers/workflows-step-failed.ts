import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const workflowsStepFailedHandler = new Hono().get(
  '/workflows.stepFailed',
  describeRoute({
    description: "Indicate that an app's step in a workflow failed to execute.",
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/workflows.stepFailed',
    },
    operationId: 'workflows_stepFailed',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkFalseSchema }).annotate({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['workflow.steps:execute'] }],
    tags: ['workflows'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ workflow_step_execute_id: Schema.String, error: Schema.String }),
    ),
  ),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
