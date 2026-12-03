import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutomateWorkflowsSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Automate Workflows'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String,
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Automate Workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    validator('json', Schema.toStandardSchemaV1(AutomateWorkflowStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
