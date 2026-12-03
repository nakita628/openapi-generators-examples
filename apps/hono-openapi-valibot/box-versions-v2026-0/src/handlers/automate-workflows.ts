import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AutomateWorkflowsSchema,
  AutomateWorkflowStartRequestSchema,
  ClientErrorSchema,
} from '../components'

export const automateWorkflowsHandler = new Hono()
  .get(
    '/automate_workflows',
    describeRoute({
      operationId: 'get_automate_workflows_v2026.0',
      summary: 'List Automate workflows defined as callable actions',
      description:
        'Returns workflow actions from Automate for a folder, using the\n`WORKFLOW` action category.',
      responses: {
        '200': {
          description: 'Returns workflow actions that can be manually started.',
          content: { 'application/json': { schema: resolver(AutomateWorkflowsSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Automate Workflows'],
    }),
    validator(
      'query',
      v.object({
        folder_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    ),
    validator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automate_workflows/:workflow_id/start',
    describeRoute({
      operationId: 'post_automate_workflows_id_start_v2026.0',
      summary: 'Start Automate workflow',
      description:
        'Starts an Automate workflow manually by using a workflow action ID and file IDs.',
      responses: {
        '204': { description: 'Starts the workflow.' },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Automate Workflows'],
    }),
    validator('param', v.object({ workflow_id: v.string() })),
    validator('header', v.object({ 'box-version': v.literal('2026.0') })),
    validator('json', AutomateWorkflowStartRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
