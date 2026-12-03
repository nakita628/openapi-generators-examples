import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
              type({ ok: DefsOkFalseSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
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
  validator('query', type({ workflow_step_execute_id: 'string', error: 'string' })),
  validator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
