import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                data: v.object({
                  webhook_signing_key: v.pipe(
                    v.string(),
                    v.description('The new webhook signing key'),
                    v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
                  ),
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
    v.partial(
      v.strictObject({
        webhook_signing_key: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
            ),
          ),
          v.description(
            'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
          ),
          v.metadata({ examples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
