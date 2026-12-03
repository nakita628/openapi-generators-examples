import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const aliasesHandler = new Hono().patch(
  '/aliases/:id/protection-bypass',
  describeRoute({
    description:
      'Update the protection bypass for the alias or deployment URL (used for user access & comment access for deployments). Used as shareable links and user scoped access for Vercel Authentication and also to allow external (logged in) people to comment on previews for Preview Comments (next-live-mode).',
    operationId: 'patchUrlProtectionBypass',
    security: [{ bearerToken: [] }],
    summary: 'Update the protection bypass for a URL',
    tags: ['aliases'],
    responses: {
      '200': {
        description: '',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
      },
      '400': {
        description:
          'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
      },
      '401': { description: 'The request is not authorized.' },
      '403': { description: 'You do not have permission to access this resource.' },
      '404': { description: '' },
      '409': { description: '' },
      '410': { description: '' },
      '428': { description: '' },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ id: Type.String({ description: 'The alias or deployment ID' }) }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
        slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Object(
          {
            ttl: Type.Optional(
              Type.Number({
                maximum: 63072000,
                description:
                  'Optional time the shareable link is valid for in seconds. If not provided, the shareable link will never expire.',
              }),
            ),
            revoke: Type.Optional(
              Type.Object(
                {
                  secret: Type.String({ description: 'Sharebale link to revoked' }),
                  regenerate: Type.Boolean({
                    description:
                      'Whether or not a new shareable link should be created after the provided secret is revoked',
                  }),
                },
                {
                  description:
                    'Optional instructions for revoking and regenerating a shareable link',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            scope: Type.Intersect([Type.Union([Type.Any(), Type.Any()]), Type.Any()], {
              description: 'Instructions for creating a user scoped protection bypass',
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            override: Type.Object({
              scope: Type.Literal('alias-protection-override'),
              action: Type.Union([Type.Literal('create'), Type.Literal('revoke')]),
            }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
