import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddCustomFieldSettingRequestSchema,
  AddFollowersRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  JobCompactSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  ProjectCompactSchema,
  ProjectDuplicateRequestSchema,
  ProjectMembershipCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectSaveAsTemplateRequestSchema,
  ProjectSectionInsertRequestSchema,
  ProjectStatusBaseSchema,
  ProjectStatusCompactSchema,
  ProjectStatusResponseSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveFollowersRequestSchema,
  RemoveMembersRequestSchema,
  SectionCompactSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  TaskCompactSchema,
  TaskCountResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects',
    describeRoute({
      description:
        'Returns the compact project records for some filtered set of projects. Use one or more of the parameters provided to filter the projects returned.\n*Note: This endpoint may timeout for large domains. Try filtering by team!*',
      operationId: 'getProjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(ProjectCompactSchema) }))),
            },
          },
          description: 'Successfully retrieved projects.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get multiple projects',
      tags: ['Projects'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.string(),
          workspace: v.string(),
          team: v.string(),
          archived: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects',
    describeRoute({
      description:
        'Create a new project in a workspace or team.\n\nEvery project is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe `workspace` parameter regardless of whether or not it is an\norganization.\n\nIf the workspace for your project is an organization, you must also\nsupply a `team` to share the project with.\n\nReturns the full record of the newly created project.',
      operationId: 'createProject',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ProjectResponseSchema }))),
            },
          },
          description: 'Successfully retrieved projects.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a project',
      tags: ['Projects'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: ProjectRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid',
    describeRoute({
      description: 'Returns the complete project record for a single project.',
      operationId: 'getProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ProjectResponseSchema }))),
            },
          },
          description: 'Successfully retrieved the requested project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:project_gid',
    describeRoute({
      description:
        'A specific, existing project can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated project record.',
      operationId: 'updateProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ProjectResponseSchema }))),
            },
          },
          description: 'Successfully updated the project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Update a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: ProjectRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_gid',
    describeRoute({
      description:
        'A specific, existing project can be deleted by making a DELETE request on\nthe URL for that project.\n\nReturns an empty data record.',
      operationId: 'deleteProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
            },
          },
          description: 'Successfully deleted the specified project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Delete a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/addCustomFieldSetting',
    describeRoute({
      description:
        'Custom fields are associated with projects by way of custom field settings.  This method creates a setting for the project.',
      operationId: 'addCustomFieldSettingForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: CustomFieldSettingResponseSchema }))),
            },
          },
          description: 'Successfully added the custom field to the project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Add a custom field to a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: AddCustomFieldSettingRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/addFollowers',
    describeRoute({
      description:
        'Adds the specified list of users as followers to the project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project. Therefore, if the users are not already members of the project, they will also become members as a result of this operation.\nReturns the updated project record.',
      operationId: 'addFollowersForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ProjectResponseSchema }))),
            },
          },
          description: 'Successfully added followers to the project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Add followers to a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: AddFollowersRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/addMembers',
    describeRoute({
      description:
        'Adds the specified list of users as members of the project. Note that a user being added as a member may also be added as a *follower* as a result of this operation. This is because the user\'s default notification settings (i.e., in the "Notifcations" tab of "My Profile Settings") will override this endpoint\'s default behavior of setting "Tasks added" notifications to `false`.\nReturns the updated project record.',
      operationId: 'addMembersForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ProjectResponseSchema }))),
            },
          },
          description: 'Successfully added members to the project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Add users to a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: AddMembersRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/custom_field_settings',
    describeRoute({
      description:
        'Returns a list of all of the custom fields settings on a project, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [getting started guide on input/output options](https://developers.asana.com/docs/#input-output-options) for more information.',
      operationId: 'getCustomFieldSettingsForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ data: v.array(CustomFieldSettingResponseSchema) })),
              ),
            },
          },
          description: 'Successfully retrieved custom field settings objects for a project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: "Get a project's custom fields",
      tags: ['Custom field settings'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/duplicate',
    describeRoute({
      description: 'Creates and returns a job that will asynchronously handle the duplication.',
      operationId: 'duplicateProject',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: JobCompactSchema }))),
            },
          },
          description: 'Successfully created the job to handle duplication.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Duplicate a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: ProjectDuplicateRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/project_briefs',
    describeRoute({
      description:
        'Creates a new project brief.\n\nReturns the full record of the newly created project brief.',
      operationId: 'createProjectBrief',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ProjectBriefResponseSchema }))),
            },
          },
          description: 'Successfully created a new project brief.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a project brief',
      tags: ['Project briefs'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: ProjectBriefRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/project_memberships',
    describeRoute({
      description: 'Returns the compact project membership records for the project.',
      operationId: 'getProjectMembershipsForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ data: v.array(ProjectMembershipCompactSchema) })),
              ),
            },
          },
          description: "Successfully retrieved the requested project's memberships.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get memberships from a project',
      tags: ['Project memberships'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          user: v.string(),
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/project_statuses',
    describeRoute({
      description:
        '*Deprecated: new integrations should prefer the `/status_updates` route.*\n\nReturns the compact project status update records for all updates on the project.',
      operationId: 'getProjectStatusesForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(ProjectStatusCompactSchema) }))),
            },
          },
          description: "Successfully retrieved the specified project's status updates.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get statuses from a project',
      tags: ['Project statuses'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/project_statuses',
    describeRoute({
      description:
        '*Deprecated: new integrations should prefer the `/status_updates` route.*\n\nCreates a new status update on the project.\n\nReturns the full record of the newly created project status update.',
      operationId: 'createProjectStatusForProject',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ProjectStatusResponseSchema }))),
            },
          },
          description: 'Successfully created a new story.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a project status',
      tags: ['Project statuses'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: ProjectStatusBaseSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/removeCustomFieldSetting',
    describeRoute({
      description: 'Removes a custom field setting from a project.',
      operationId: 'removeCustomFieldSettingForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
            },
          },
          description: 'Successfully removed the custom field from the project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Remove a custom field from a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: RemoveCustomFieldSettingRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/removeFollowers',
    describeRoute({
      description:
        'Removes the specified list of users from following the project, this will not affect project membership status.\nReturns the updated project record.',
      operationId: 'removeFollowersForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ProjectResponseSchema }))),
            },
          },
          description: 'Successfully removed followers from the project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Remove followers from a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: RemoveFollowersRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/removeMembers',
    describeRoute({
      description:
        'Removes the specified list of users from members of the project.\nReturns the updated project record.',
      operationId: 'removeMembersForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: ProjectResponseSchema }))),
            },
          },
          description: 'Successfully removed the members from the project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Remove users from a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: RemoveMembersRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/saveAsTemplate',
    describeRoute({
      description:
        "Creates and returns a job that will asynchronously handle the project template creation. Note that\nwhile the resulting project template can be accessed with the API, it won't be visible in the Asana\nUI until Project Templates 2.0 is launched in the app. See more in [this forum post](https://forum.asana.com/t/a-new-api-for-project-templates/156432).",
      operationId: 'projectSaveAsTemplate',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: JobCompactSchema }))),
            },
          },
          description: 'Successfully created the job to handle project template creation.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a project template from a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: ProjectSaveAsTemplateRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/sections',
    describeRoute({
      description: 'Returns the compact records for all sections in the specified project.',
      operationId: 'getSectionsForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(SectionCompactSchema) }))),
            },
          },
          description: 'Successfully retrieved sections in project.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get sections in a project',
      tags: ['Sections'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/sections',
    describeRoute({
      description:
        'Creates a new section in a project.\nReturns the full record of the newly created section.',
      operationId: 'createSectionForProject',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: SectionResponseSchema }))),
            },
          },
          description: 'Successfully created the specified section.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a section in a project',
      tags: ['Sections'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: SectionRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_gid/sections/insert',
    describeRoute({
      description:
        'Move sections relative to each other. One of\n`before_section` or `after_section` is required.\n\nSections cannot be moved between projects.\n\nReturns an empty data block.',
      operationId: 'insertSectionForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: EmptyResponseSchema }))),
            },
          },
          description: 'Successfully moved the specified section.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Move or Insert sections',
      tags: ['Sections'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', v.partial(v.object({ data: ProjectSectionInsertRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/task_counts',
    describeRoute({
      description:
        'Get an object that holds task count fields. **All fields are excluded by default**. You must [opt in](/docs/input-output-options) using `opt_fields` to get any information from this endpoint.\n\nThis endpoint has an additional [rate limit](/docs/standard-rate-limits) and each field counts especially high against our [cost limits](/docs/cost-limits).\n\nMilestones are just tasks, so they are included in the `num_tasks`, `num_incomplete_tasks`, and `num_completed_tasks` counts.',
      operationId: 'getTaskCountsForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: TaskCountResponseSchema }))),
            },
          },
          description: "Successfully retrieved the requested project's task counts.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get task count of a project',
      tags: ['Projects'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_gid/tasks',
    describeRoute({
      description:
        'Returns the compact task records for all tasks within the given project, ordered by their priority within the project. Tasks can exist in more than one project at a time.',
      operationId: 'getTasksForProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(TaskCompactSchema) }))),
            },
          },
          description: "Successfully retrieved the requested project's tasks.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get tasks from a project',
      tags: ['Tasks'],
    }),
    validator('param', v.object({ project_gid: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          completed_since: v.string(),
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
