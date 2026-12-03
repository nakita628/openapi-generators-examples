import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const workflowsUpdateStepHandler = new Hono().get(
  '/workflows.updateStep',
  describeRoute({
    description: 'Update the configuration for a workflow extension step.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/workflows.updateStep',
    },
    operationId: 'workflows_updateStep',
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
  validator(
    'query',
    type({
      workflow_step_edit_id: 'string',
      'inputs?': 'string',
      'outputs?': 'string',
      'step_name?': 'string',
      'step_image_url?': 'string',
    }),
  ),
  validator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
