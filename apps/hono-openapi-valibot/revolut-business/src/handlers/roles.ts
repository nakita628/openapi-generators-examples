import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.array(RoleSchema)),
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
    v.object({
      created_before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        'the date-time at which the request is made',
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
    }),
  ),
  validator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
      ),
      'revolut-api-timestamp': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
      ),
      'revolut-api-signature': v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
