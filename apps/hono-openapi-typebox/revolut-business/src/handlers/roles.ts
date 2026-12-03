import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorWithIdSchema,
  RoleSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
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

export const rolesHandler = new Hono().get(
  '/roles',
  describeRoute({
    summary: 'Retrieve team roles',
    operationId: 'getRoles',
    description:
      'Get the list of roles for your business.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    tags: ['Teams'],
    responses: {
      '200': {
        description: 'Information about roles of the business',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(RoleSchema))),
            example: [
              {
                id: 'owner',
                name: 'Owner',
                created_at: '2023-09-07T09:21:12.962303Z',
                updated_at: '2023-09-07T09:21:12.962303Z',
              },
              {
                id: 'member',
                name: 'Member',
                created_at: '2023-09-07T09:21:12.962303Z',
                updated_at: '2023-09-07T09:21:12.962303Z',
              },
              {
                id: 'viewer',
                name: 'Viewer',
                created_at: '2023-09-07T09:21:12.962303Z',
                updated_at: '2023-09-07T09:21:12.962303Z',
              },
              {
                id: 'a40b6121-350b-4d2e-9ba1-9dab61a18d46',
                name: 'Example custom role',
                created_at: '2023-09-07T09:21:12.963143Z',
                updated_at: '2023-09-07T09:21:12.963143Z',
              },
            ],
          },
        },
      },
      '400': {
        description: 'Bad pagination parameters',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)),
            example: {
              error_id: 'ec4bef87-0141-4b5e-aca8-724988661e0e',
              code: 2101,
              message: "Query parameter 'limit' must be at most 1000",
            },
          },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      default: {
        description: 'Unexpected error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorWithIdSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        created_before: Type.Optional(
          Type.String({
            format: 'date-time',
            default: 'the date-time at which the request is made',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '100',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
