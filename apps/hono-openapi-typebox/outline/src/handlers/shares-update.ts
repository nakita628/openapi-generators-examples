import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ShareSchema,
  PolicySchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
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

export const sharesUpdateHandler = new Hono().post(
  '/shares.update',
  describeRoute({
    tags: ['Shares'],
    summary: 'Update a share',
    description:
      "Allows changing an existing share's published status, which removes authentication and makes it available to anyone with the link.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(ShareSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'sharesUpdate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        published: Type.Boolean(),
        title: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 255,
              description:
                'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
            }),
            Type.Null(),
          ]),
        ),
        iconUrl: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uri',
              maxLength: 4096,
              description:
                'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
            }),
            Type.Null(),
          ]),
        ),
        expiresAt: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
