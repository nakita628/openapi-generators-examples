import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.Struct({
                    webhook_signing_key: Schema.String.annotate({
                      description: 'The new webhook signing key',
                      jsonSchemaExamples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
                    }),
                  }),
                }),
              ),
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(StdErrorSchema)) },
        },
      },
      '500': ServerErrorResponse,
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          webhook_signing_key: Schema.optionalKey(
            Schema.String.check(
              Schema.isUUID(),
              Schema.isPattern(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
              ),
            ).annotate({
              description:
                'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
              jsonSchemaExamples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['webhook_signing_key'].includes(key)),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
