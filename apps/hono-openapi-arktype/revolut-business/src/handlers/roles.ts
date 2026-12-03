import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorWithIdSchema,
  RoleSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
} from '../components'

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
            schema: resolver(type(RoleSchema).array()),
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
            schema: resolver(ErrorWithIdSchema),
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
        content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
      },
    },
  }),
  validator(
    'query',
    type({
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 1000'),
    }),
  ),
  validator(
    'header',
    type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
