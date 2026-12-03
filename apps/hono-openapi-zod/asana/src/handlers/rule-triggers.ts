import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RuleTriggerRequestSchema,
  RuleTriggerResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const ruleTriggersHandler = new Hono().post(
  '/rule_triggers/:rule_trigger_gid/run',
  describeRoute({
    summary: 'Trigger a rule',
    description:
      'Trigger a rule which uses an ["incoming web request"](/docs/incoming-web-requests) trigger.',
    tags: ['Rules'],
    operationId: 'triggerRule',
    responses: {
      '200': {
        description: 'Successfully triggered a rule.',
        content: {
          'application/json': {
            schema: resolver(z.object({ data: RuleTriggerResponseSchema.exactOptional() })),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '402': PaymentRequiredResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: [] }],
  }),
  validator('param', z.object({ rule_trigger_gid: z.string() })),
  validator('json', z.object({ data: RuleTriggerRequestSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
