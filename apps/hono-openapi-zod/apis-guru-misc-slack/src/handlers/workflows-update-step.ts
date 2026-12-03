import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .looseObject({ ok: DefsOkTrueSchema })
                .meta({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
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
              z
                .looseObject({ ok: DefsOkFalseSchema })
                .meta({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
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
    z.object({
      workflow_step_edit_id: z.string(),
      inputs: z.string().exactOptional(),
      outputs: z.string().exactOptional(),
      step_name: z.string().exactOptional(),
      step_image_url: z.string().exactOptional(),
    }),
  ),
  validator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
