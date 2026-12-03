import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StdErrorSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ForbiddenResponse,
  ServerErrorResponse,
} from '../components'

export const environmentHandler = new Hono().post(
  '/environment/webhook-signing-key/rotate',
  describeRoute({
    summary: 'Rotate the webhook signing key',
    description:
      'Replace the key Nango signs its webhooks with. The previous key stops being used within 5 minutes,\nso verify against both during that window.\n',
    responses: {
      '200': {
        description: 'The new webhook signing key',
        content: {
          'application/json': {
            schema: resolver(
              type({
                data: type({
                  webhook_signing_key: type('string').describe('The new webhook signing key'),
                }),
              }),
            ),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '409': {
        description:
          'The environment has more than one webhook signing key and cannot be rotated automatically.',
        content: { 'application/json': { schema: resolver(StdErrorSchema) } },
      },
      '500': ServerErrorResponse,
    },
  }),
  validator(
    'json',
    type({
      'webhook_signing_key?': type('string.uuid')
        .and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
        )
        .describe(
          'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
        ),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
