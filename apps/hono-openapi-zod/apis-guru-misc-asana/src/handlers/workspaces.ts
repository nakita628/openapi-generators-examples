import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AsanaNamedResourceSchema,
  AuditLogEventSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  TagCompactSchema,
  TagResponseSchema,
  TaskCompactSchema,
  TeamCompactSchema,
  UserBaseResponseSchema,
  UserCompactSchema,
  WorkspaceAddUserRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
  WorkspaceRemoveUserRequestSchema,
  WorkspaceResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    describeRoute({
      description: 'Returns the compact records for all workspaces visible to the authorized user.',
      operationId: 'getWorkspaces',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(WorkspaceCompactSchema).exactOptional() })),
            },
          },
          description: 'Return all workspaces visible to the authorized user.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get multiple workspaces',
      tags: ['Workspaces'],
    }),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid',
    describeRoute({
      description: 'Returns the full workspace record for a single workspace.',
      operationId: 'getWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: WorkspaceResponseSchema.exactOptional() })),
            },
          },
          description: 'Return the full workspace record.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a workspace',
      tags: ['Workspaces'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_gid',
    describeRoute({
      description:
        'A specific, existing workspace can be updated by making a PUT request on the URL for that workspace. Only the fields provided in the data block will be updated; any unspecified fields will remain unchanged.\nCurrently the only field that can be modified for a workspace is its name.\nReturns the complete, updated workspace record.',
      operationId: 'updateWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: WorkspaceResponseSchema.exactOptional() })),
            },
          },
          description: 'Update for the workspace was successful.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Update a workspace',
      tags: ['Workspaces'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: WorkspaceCompactSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/addUser',
    describeRoute({
      description:
        'Add a user to a workspace or organization.\nThe user can be referenced by their globally unique user ID or their email address. Returns the full user record for the invited user.',
      operationId: 'addUserForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: UserBaseResponseSchema.exactOptional() })),
            },
          },
          description: 'The user was added successfully to the workspace or organization.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Add a user to a workspace or organization',
      tags: ['Workspaces'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: WorkspaceAddUserRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/audit_log_events',
    describeRoute({
      description:
        'Retrieve the audit log events that have been captured in your domain.\n\nThis endpoint will return a list of [AuditLogEvent](/docs/audit-log-event) objects, sorted by creation time in ascending order. Note that the Audit Log API captures events from October 8th, 2021 and later. Queries for events before this date will not return results.\n\nThere are a number of query parameters (below) that can be used to filter the set of [AuditLogEvent](/docs/audit-log-event) objects that are returned in the response. Any combination of query parameters is valid. When no filters are provided, all of the events that have been captured in your domain will match.\n\nThe list of events will always be [paginated](/docs/pagination). The default limit is 1000 events. The next set of events can be retrieved using the `offset` from the previous response. If there are no events that match the provided filters in your domain, the endpoint will return `null` for the `next_page` field. Querying again with the same filters may return new events if they were captured after the last request. Once a response includes a `next_page` with an `offset`, subsequent requests can be made with the latest `offset` to poll for new events that match the provided filters.\n\nWhen no `offset` is provided, the response will begin with the oldest events that match the provided filters. It is important to note that [AuditLogEvent](/docs/audit-log-event) objects will be permanently deleted from our systems after 90 days. If you wish to keep a permanent record of these events, we recommend using a SIEM tool to ingest and store these logs.',
      operationId: 'getAuditLogEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(AuditLogEventSchema).exactOptional() })),
            },
          },
          description: 'AuditLogEvents were successfully retrieved.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get audit log events',
      tags: ['Audit log API'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        start_at: z.iso.datetime({ offset: true }).exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
        event_type: z.string().exactOptional(),
        actor_type: z
          .enum(['user', 'asana', 'asana_support', 'anonymous', 'external_administrator'])
          .exactOptional(),
        actor_gid: z.string().exactOptional(),
        resource_gid: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/custom_fields',
    describeRoute({
      description:
        'Returns a list of the compact representation of all of the custom fields in a workspace.',
      operationId: 'getCustomFieldsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(CustomFieldResponseSchema).exactOptional() }),
              ),
            },
          },
          description: 'Successfully retrieved all custom fields for the given workspace.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: "Get a workspace's custom fields",
      tags: ['Custom fields'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/projects',
    describeRoute({
      description:
        'Returns the compact project records for all projects in the workspace.\n*Note: This endpoint may timeout for large domains. Prefer the `/teams/{team_gid}/projects` endpoint.*',
      operationId: 'getProjectsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(ProjectCompactSchema).exactOptional() })),
            },
          },
          description: "Successfully retrieved the requested workspace's projects.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get all projects in a workspace',
      tags: ['Projects'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        archived: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/projects',
    describeRoute({
      description:
        'Returns the compact project records for all projects in the workspace.\n\nIf the workspace for your project is an organization, you must also\nsupply a team to share the project with.\n\nReturns the full record of the newly created project.',
      operationId: 'createProjectForWorkspace',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: ProjectResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully created a new project in the specified workspace.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a project in a workspace',
      tags: ['Projects'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: ProjectRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/removeUser',
    describeRoute({
      description:
        'Remove a user from a workspace or organization.\nThe user making this call must be an admin in the workspace. The user can be referenced by their globally unique user ID or their email address.\nReturns an empty data record.',
      operationId: 'removeUserForWorkspace',
      responses: {
        '204': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'The user was removed successfully to the workspace or organization.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Remove a user from a workspace or organization',
      tags: ['Workspaces'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: WorkspaceRemoveUserRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tags',
    describeRoute({
      description:
        'Returns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.',
      operationId: 'getTagsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TagCompactSchema).exactOptional() })),
            },
          },
          description: 'Successfully retrieved the specified set of tags.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get tags in a workspace',
      tags: ['Tags'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace_gid/tags',
    describeRoute({
      description:
        'Creates a new tag in a workspace or organization.\n\nEvery tag is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe workspace parameter regardless of whether or not it is an\norganization.\n\nReturns the full record of the newly created tag.',
      operationId: 'createTagForWorkspace',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TagResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully created the newly specified tag.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a tag in a workspace',
      tags: ['Tags'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ data: TagResponseSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/tasks/search',
    describeRoute({
      description:
        "To mirror the functionality of the Asana web app's advanced search feature, the Asana API has a task search endpoint that allows you to build complex filters to find and retrieve the exact data you need.\n#### Premium access\nLike the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:\n\n- The workspace in which the search is being performed is a premium workspace - The user is a member of a premium team inside the workspace\n\nEven if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](https://developers.asana.com/docs/#pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a task that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product.\n#### Rate limits\nYou may receive a `429 Too Many Requests` response if you hit any of our [rate limits](https://developers.asana.com/docs/#rate-limits).\n#### Custom field parameters\n| Parameter name | Custom field type | Accepted type |\n|---|---|---|\n| custom_fields.{gid}.is_set | All | Boolean |\n| custom_fields.{gid}.value | Text | String |\n| custom_fields.{gid}.value | Number | Number |\n| custom_fields.{gid}.value | Enum | Enum option ID |\n| custom_fields.{gid}.starts_with | Text only | String |\n| custom_fields.{gid}.ends_with | Text only | String |\n| custom_fields.{gid}.contains | Text only | String |\n| custom_fields.{gid}.less_than | Number only | Number |\n| custom_fields.{gid}.greater_than | Number only | Number |\n\n\nFor example, if the gid of the custom field is 12345, these query parameter to find tasks where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`.\n\n**Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field\n\n*Note: If you specify `projects.any` and `sections.any`, you will receive tasks for the project **and** tasks for the section. If you're looking for only tasks in a section, omit the `projects.any` from the request.*",
      operationId: 'searchTasksForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
            },
          },
          description: "Successfully retrieved the section's tasks.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Search tasks in a workspace',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        text: z.string().exactOptional(),
        resource_subtype: z
          .enum(['default_task', 'milestone'])
          .default('milestone')
          .exactOptional(),
        'assignee.any': z.string().exactOptional(),
        'assignee.not': z.string().exactOptional(),
        'portfolios.any': z.string().exactOptional(),
        'projects.any': z.string().exactOptional(),
        'projects.not': z.string().exactOptional(),
        'projects.all': z.string().exactOptional(),
        'sections.any': z.string().exactOptional(),
        'sections.not': z.string().exactOptional(),
        'sections.all': z.string().exactOptional(),
        'tags.any': z.string().exactOptional(),
        'tags.not': z.string().exactOptional(),
        'tags.all': z.string().exactOptional(),
        'teams.any': z.string().exactOptional(),
        'followers.not': z.string().exactOptional(),
        'created_by.any': z.string().exactOptional(),
        'created_by.not': z.string().exactOptional(),
        'assigned_by.any': z.string().exactOptional(),
        'assigned_by.not': z.string().exactOptional(),
        'liked_by.not': z.string().exactOptional(),
        'commented_on_by.not': z.string().exactOptional(),
        'due_on.before': z.iso.date().exactOptional(),
        'due_on.after': z.iso.date().exactOptional(),
        due_on: z.iso.date().nullable().exactOptional(),
        'due_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'due_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'start_on.before': z.iso.date().exactOptional(),
        'start_on.after': z.iso.date().exactOptional(),
        start_on: z.iso.date().nullable().exactOptional(),
        'created_on.before': z.iso.date().exactOptional(),
        'created_on.after': z.iso.date().exactOptional(),
        created_on: z.iso.date().nullable().exactOptional(),
        'created_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'created_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'completed_on.before': z.iso.date().exactOptional(),
        'completed_on.after': z.iso.date().exactOptional(),
        completed_on: z.iso.date().nullable().exactOptional(),
        'completed_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'completed_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        'modified_on.before': z.iso.date().exactOptional(),
        'modified_on.after': z.iso.date().exactOptional(),
        modified_on: z.iso.date().nullable().exactOptional(),
        'modified_at.before': z.iso.datetime({ offset: true }).exactOptional(),
        'modified_at.after': z.iso.datetime({ offset: true }).exactOptional(),
        is_blocking: z.stringbool().exactOptional(),
        is_blocked: z.stringbool().exactOptional(),
        has_attachment: z.stringbool().exactOptional(),
        completed: z.stringbool().exactOptional(),
        is_subtask: z.stringbool().exactOptional(),
        sort_by: z
          .enum(['due_date', 'created_at', 'completed_at', 'likes', 'modified_at'])
          .default('modified_at')
          .exactOptional(),
        sort_ascending: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/teams',
    describeRoute({
      description:
        'Returns the compact records for all teams in the workspace visible to the authorized user.',
      operationId: 'getTeamsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TeamCompactSchema).exactOptional() })),
            },
          },
          description:
            'Returns the team records for all teams in the organization or workspace accessible to the authenticated user.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get teams in a workspace',
      tags: ['Teams'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/typeahead',
    describeRoute({
      description:
        "Retrieves objects in the workspace based via an auto-completion/typeahead\nsearch algorithm. This feature is meant to provide results quickly, so do\nnot rely on this API to provide extremely accurate search results. The\nresult set is limited to a single page of results with a maximum size, so\nyou won’t be able to fetch large numbers of results.\n\nThe typeahead search API provides search for objects from a single\nworkspace. This endpoint should be used to query for objects when\ncreating an auto-completion/typeahead search feature. This API is meant\nto provide results quickly and should not be relied upon for accurate or\nexhaustive search results. The results sets are limited in size and\ncannot be paginated.\n\nQueries return a compact representation of each object which is typically\nthe gid and name fields. Interested in a specific set of fields or all of\nthe fields?! Of course you are. Use field selectors to manipulate what\ndata is included in a response.\n\nResources with type `user` are returned in order of most contacted to\nleast contacted. This is determined by task assignments, adding the user\nto projects, and adding the user as a follower to tasks, messages,\netc.\n\nResources with type `project` are returned in order of recency. This is\ndetermined when the user visits the project, is added to the project, and\ncompletes tasks in the project.\n\nResources with type `task` are returned with priority placed on tasks\nthe user is following, but no guarantee on the order of those tasks.\n\nResources with type `project_template` are returned with priority\nplaced on favorited project templates.\n\nLeaving the `query` string empty or omitted will give you results, still\nfollowing the resource ordering above. This could be used to list users or\nprojects that are relevant for the requesting user's api token.",
      operationId: 'typeaheadForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({ data: z.array(AsanaNamedResourceSchema).exactOptional() })
                  .meta({
                    description:
                      'A generic list of objects, such as those returned by the typeahead search endpoint.',
                  }),
              ),
            },
          },
          description: 'Successfully retrieved objects via a typeahead search algorithm.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get objects via typeahead',
      tags: ['Typeahead'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        resource_type: z
          .enum(['custom_field', 'project', 'project_template', 'portfolio', 'tag', 'task', 'user'])
          .default('user'),
        type: z
          .enum(['custom_field', 'portfolio', 'project', 'tag', 'task', 'user'])
          .default('user')
          .exactOptional(),
        query: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/users',
    describeRoute({
      description:
        'Returns the compact records for all users in the specified workspace or organization.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
      operationId: 'getUsersForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(UserCompactSchema).exactOptional() })),
            },
          },
          description: 'Return the users in the specified workspace or org.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get users in a workspace or organization',
      tags: ['Users'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_gid/workspace_memberships',
    describeRoute({
      description: 'Returns the compact workspace membership records for the workspace.',
      operationId: 'getWorkspaceMembershipsForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.array(WorkspaceMembershipCompactSchema).exactOptional() }),
              ),
            },
          },
          description: "Successfully retrieved the requested workspace's memberships.",
        },
      },
      summary: 'Get the workspace memberships for a workspace',
      tags: ['Workspace memberships'],
    }),
    validator('param', z.object({ workspace_gid: z.string() })),
    validator(
      'query',
      z.object({
        user: z.string().exactOptional(),
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
