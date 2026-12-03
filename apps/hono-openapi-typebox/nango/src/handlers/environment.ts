import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StdErrorSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ForbiddenResponse,
  ServerErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Object({
                    webhook_signing_key: Type.String({
                      description: 'The new webhook signing key',
                      examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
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
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(StdErrorSchema)) } },
      },
      '500': ServerErrorResponse,
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          webhook_signing_key: Type.Optional(
            Type.String({
              format: 'uuid',
              pattern:
                '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$',
              description:
                'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
              examples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
