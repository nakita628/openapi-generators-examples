import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorWithIdSchema,
  TeamMemberSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
} from '../components'

export const teamMembersHandler = new Hono()
  .get(
    '/team-members',
    describeRoute({
      summary: 'Retrieve a list of team members',
      operationId: 'getTeamMembers',
      description:
        'Get information about all the team members of your business.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Teams'],
      responses: {
        '200': {
          description: 'Information about team members of the business',
          content: {
            'application/json': {
              schema: resolver(v.array(TeamMemberSchema)),
              example: [
                {
                  email: 'john.doe@example.com',
                  id: '76969b71-a123-42dc-b874-a34688d7bba4',
                  role_id: 'owner',
                  state: 'active',
                  first_name: 'John',
                  last_name: 'Doe',
                  created_at: '2022-09-07T09:19:31.592368Z',
                  updated_at: '2022-09-07T09:21:24.346670Z',
                },
                {
                  email: 'john.smith@example.com',
                  id: '168922e1-594f-4ca0-93b2-56b742f3936b',
                  role_id: '024abb3d-06da-4701-9254-dfcc3da38385',
                  state: 'active',
                  created_at: '2022-09-07T09:19:32.592368Z',
                  updated_at: '2022-09-07T09:21:25.346670Z',
                  department_id: '9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c',
                  manager_id: '76969b71-a123-42dc-b874-a34688d7bba4',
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
                error_id: '4d5e6f7a-8b9c-0d1e-2f3a-4b5c6d7e8f9a',
                code: 2101,
                message: 'Parameter limit must be a valid integer in range: [1, 1000]',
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
  .post(
    '/team-members',
    describeRoute({
      summary: 'Invite a new member to your business',
      operationId: 'inviteTeamMember',
      description:
        'Invite a new member to your business account.\n\nWhen you invite a new team member to your business account, an invitation is sent to their email address that you provided in this request.\nTo join your business account, the new team member has to accept this invitation.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '201': {
          description: 'Information about the new member',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('The email address of the invited member.'),
                  ),
                  id: v.pipe(v.string(), v.description('The ID of the invited member.')),
                  role_id: v.pipe(
                    v.string(),
                    v.description(
                      'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) assigned to the member.',
                    ),
                  ),
                  created_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date and time when the member was created.'),
                  ),
                  updated_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date and time when the member was last updated.'),
                  ),
                }),
              ),
              example: {
                email: 'john.smith@example.com',
                id: '76969b71-a123-42dc-b874-a34688d7bba4',
                role_id: '0098ac28-b92f-435e-a3a2-2829d3918dfb',
                created_at: '2022-09-07T09:19:31.592368Z',
                updated_at: '2022-09-07T09:21:24.346670Z',
              },
            },
          },
        },
        '400': {
          description:
            'Bad request, for example, invalid role ID or invalid email address provided',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                invalid_role_id_uuid: {
                  summary: 'Invalid role ID (UUID)',
                  value: {
                    error_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                    code: 3053,
                    message: 'Business role 0098ac28-b92f-435e-a3a2-2829d3918dfb not found',
                  },
                },
                invalid_role_id_default: {
                  summary: 'Invalid role ID (non-UUID)',
                  value: {
                    error_id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
                    code: 3402,
                    message: 'Invalid role: nonexistent_role_id',
                  },
                },
                invalid_email: {
                  summary: 'Invalid email address',
                  value: {
                    error_id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
                    code: 3000,
                    message: 'Invalid email address: (masked) ****.*******.*******.***',
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': {
          description: 'Team member with the given email cannot be invited',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                user_already_invited: {
                  summary: 'Team member already invited',
                  value: {
                    error_id: '6a577522-c02c-a59b-b43f-2169bf4feb21',
                    code: 33005,
                    message: 'Team member with given email has already been invited',
                  },
                },
                user_is_member_of_another_business: {
                  summary: 'Team member cannot be invited',
                  value: {
                    error_id: '7b688633-d13d-b6ac-c543-3270a050fc32',
                    code: 33008,
                    message: 'Team member with given email cannot be invited',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address of the invited member.'),
        ),
        role_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team-members/:team_member_id',
    describeRoute({
      summary: 'Retrieve a team member',
      operationId: 'getTeamMemberById',
      description:
        'Get information about a specific team member by their ID.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Read | `team-members:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
      tags: ['Teams'],
      responses: {
        '200': {
          description: 'Team member details',
          content: {
            'application/json': {
              schema: resolver(TeamMemberSchema),
              example: {
                id: '76969b71-a123-42dc-b874-a34688d7bba4',
                email: 'dana.white@example.com',
                role_id: 'admin',
                state: 'active',
                created_at: '2026-07-02T12:01:37.605141Z',
                updated_at: '2026-07-02T12:06:29.234986Z',
                first_name: 'Dana',
                last_name: 'White',
              },
            },
          },
        },
        '400': {
          description: 'Invalid path parameter',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '6a5e4243-6a9c-a966-9800-06a73f092fc7',
                code: 2101,
                message: "Path parameter 'teamMemberId' must be a valid UUID",
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the team member doesn't exist.\nThis can happen when, for example, the team member has been deleted, or the provided team member ID is incorrect.",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '2601eb7c-6569-42b0-8dc1-dac520229a19',
                code: 3006,
                message: 'Team member with id 76969b71-a123-42dc-b874-a34688d7bba4 not found',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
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
  .delete(
    '/team-members/:team_member_id',
    describeRoute({
      summary: 'Delete a team member',
      operationId: 'deleteTeamMember',
      description:
        'Delete a specific member of your team.\n\n:::note\nThis action does not delete the person’s Revolut Business user account – it only removes them from your team.\nThey will lose access to your Revolut Business account and team but can still log in to Revolut Business.\nTheir user account will remain linked to any other teams and accounts it’s associated with.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '204': { description: 'Team member was deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the team member that you're trying to delete doesn't exist.\nThis can happen when, for example, the team member has already been deleted, or the provided team member ID is incorrect.",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '2601eb7c-6569-42b0-8dc1-dac520229a19',
                code: 3006,
                message: 'User not found: 76969b71-a123-42dc-b874-a34688d7bba4',
              },
            },
          },
        },
        '422': {
          description: 'Cannot modify owner',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '86d3f68c-2086-403f-8a73-cf6efb0cecd7',
                code: 3547,
                message: 'Cannot modify owner',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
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
  .put(
    '/team-members/:team_member_id/department',
    describeRoute({
      summary: 'Assign a department to a team member',
      operationId: 'assignDepartment',
      description:
        'Assign a department to a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members) and [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '204': { description: 'Department was assigned to the team member.' },
        '400': {
          description: 'Bad request\n\nReturned when the specified department does not exist.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: 'f3ef4ce5-9248-4918-97c3-df576a2bec1d',
                code: 2101,
                message: 'Department with id 9b3f7a2c-1d4e-4f5b-8a6c-7d8e9f0a1b2c not found',
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the team member that you're trying to update doesn't exist.",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '2601eb7c-6569-42b0-8dc1-dac520229a19',
                code: 3006,
                message: 'Team member with id 76969b71-a123-42dc-b874-a34688d7bba4 not found',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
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
    validator(
      'json',
      v.object({
        department_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the department to assign to the team member.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/team-members/:team_member_id/department',
    describeRoute({
      summary: 'Remove department from a team member',
      operationId: 'unassignDepartment',
      description:
        'Remove the department assignment from a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '204': { description: 'Department was unassigned from the team member.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the team member that you're trying to update doesn't exist.",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '2601eb7c-6569-42b0-8dc1-dac520229a19',
                code: 3006,
                message: 'Team member with id d1199d76-572f-4837-8a0b-5d527a97934b not found',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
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
  .put(
    '/team-members/:team_member_id/manager',
    describeRoute({
      summary: 'Assign a manager to a team member',
      operationId: 'assignManager',
      description:
        'Assign a manager to a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '204': { description: 'Manager was assigned to the team member.' },
        '400': {
          description: 'Bad request\n\nReturned when the specified manager does not exist.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: 'e353844c-cde2-4dd6-94a4-13fab4f0d2b7',
                code: 2101,
                message: 'Manager with id a1b2c3d4-e5f6-7890-abcd-ef1234567890 not found',
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the team member that you're trying to update doesn't exist.",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: 'dc32fe7f-4118-4f91-bbfc-7f756195b71d',
                code: 3006,
                message: 'Team member with id 76969b71-a123-42dc-b874-a34688d7bba4 not found',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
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
    validator(
      'json',
      v.object({
        manager_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the manager to assign to the team member.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/team-members/:team_member_id/manager',
    describeRoute({
      summary: 'Remove manager from a team member',
      operationId: 'unassignManager',
      description:
        'Remove the manager assignment from a specific team member.\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '204': { description: 'Manager was unassigned from the team member.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the team member that you're trying to update doesn't exist.",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '816b404e-9ccb-456d-a087-68e060031d74',
                code: 3006,
                message: 'Team member with id 76969b71-a123-42dc-b874-a34688d7bba4 not found',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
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
  .put(
    '/team-members/:team_member_id/role',
    describeRoute({
      summary: "Update a team member's role",
      operationId: 'updateTeamMemberRole',
      description:
        'Update the role assigned to a specific team member.\n\n:::note\nYou cannot modify the business owner or assign the owner role to another team member.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '204': { description: 'Role was updated.' },
        '400': {
          description:
            'Bad request\n\nReturned when the specified role ID does not exist or does not belong to this business.',
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '87524a16-6cb3-4f76-9535-133ebfc68134',
                code: 2101,
                message: 'Role with id a40b6121-350b-4d2e-9ba1-9dab61a18d46 not found',
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the team member that you're trying to update doesn't exist.",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: 'f4df1fa0-9582-44f1-bd07-d63ef2cce9a7',
                code: 3006,
                message: 'Team member with id 76969b71-a123-42dc-b874-a34688d7bba4 not found',
              },
            },
          },
        },
        '422': {
          description:
            "Cannot modify owner\n\nReturned when you're trying to modify the business owner or assign the owner role to another team member.",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '86d3f68c-2086-403f-8a73-cf6efb0cecd7',
                code: 3547,
                message: 'Cannot modify owner',
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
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
    validator(
      'json',
      v.object({
        role_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description(
            'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team-members/:team_member_id/suspend',
    describeRoute({
      summary: 'Suspend a team member',
      operationId: 'suspendTeamMember',
      description:
        'Suspend a specific team member, preventing them from accessing the business.\n\nTo restore access, use the [Unsuspend a team member](#unsuspend-team-member) operation.\n\n:::note\nYou cannot suspend the business owner.\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '204': { description: 'Team member was suspended.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the team member that you're trying to suspend doesn't exist.",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '0d493577-2918-4de0-8484-414d87ed7c17',
                code: 3006,
                message: 'Team member with id 76969b71-a123-42dc-b874-a34688d7bba4 not found',
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity\n\nReturned when:\n- You're trying to suspend the business owner.\n- The team member has a pending invitation (they haven't accepted it yet).",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                cannot_suspend_owner: {
                  summary: 'Cannot suspend owner',
                  value: {
                    error_id: '5e830574-32db-4854-b17d-7c3fbc2db11d',
                    code: 3547,
                    message: 'Cannot modify owner',
                  },
                },
                member_pending_invitation: {
                  summary: 'Member has a pending invitation',
                  value: {
                    error_id: '7a1e2f3b-4c5d-6e7f-8a9b-0c1d2e3f4a5b',
                    code: 3100,
                    message: 'Invalid request',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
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
  .post(
    '/team-members/:team_member_id/unsuspend',
    describeRoute({
      summary: 'Unsuspend a team member',
      operationId: 'unsuspendTeamMember',
      description:
        'Unsuspend a [suspended](#suspend-team-member) team member, restoring their access to the business.\n\n:::note\nYou cannot unsuspend the business owner (the owner cannot be suspended).\n:::\n\nFor more information, see the guides: [Manage team members](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-team-members).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Team members | Write | `team-members:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
      tags: ['Teams'],
      responses: {
        '204': { description: 'Team member was unsuspended.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': {
          description:
            "Not found\n\nReturned when the team member that you're trying to unsuspend doesn't exist.",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              example: {
                error_id: '4686c3a2-8b42-42a3-b6d8-23448696b36b',
                code: 3006,
                message: 'Team member with id 76969b71-a123-42dc-b874-a34688d7bba4 not found',
              },
            },
          },
        },
        '422': {
          description:
            "Unprocessable entity\n\nReturned when:\n- You're trying to unsuspend the business owner (the owner cannot be suspended).\n- The team member has a pending invitation (they haven't accepted it yet).",
          content: {
            'application/json': {
              schema: resolver(ErrorWithIdSchema),
              examples: {
                cannot_unsuspend_owner: {
                  summary: 'Cannot unsuspend owner',
                  value: {
                    error_id: '89030a00-0aaf-4f8e-b578-f1ca62062c08',
                    code: 3547,
                    message: 'Cannot modify owner',
                  },
                },
                member_pending_invitation: {
                  summary: 'Member has a pending invitation',
                  value: {
                    error_id: '9b2f3g4c-5d6e-7f8a-9b0c-1d2e3f4a5b6c',
                    code: 3100,
                    message: 'Invalid request',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorWithIdSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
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
