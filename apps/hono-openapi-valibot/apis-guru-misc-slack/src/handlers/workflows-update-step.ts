import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.looseObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                ),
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
              v.pipe(
                v.looseObject({ ok: DefsOkFalseSchema }),
                v.description(
                  'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                ),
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
    v.object({
      workflow_step_edit_id: v.string(),
      inputs: v.optional(v.string()),
      outputs: v.optional(v.string()),
      step_name: v.optional(v.string()),
      step_image_url: v.optional(v.string()),
    }),
  ),
  validator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
