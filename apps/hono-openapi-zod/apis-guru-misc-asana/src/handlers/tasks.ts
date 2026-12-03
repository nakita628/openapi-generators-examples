import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  JobCompactSchema,
  ModifyDependenciesRequestSchema,
  ModifyDependentsRequestSchema,
  ProjectCompactSchema,
  StoryBaseSchema,
  StoryResponseSchema,
  TagCompactSchema,
  TaskAddFollowersRequestSchema,
  TaskAddProjectRequestSchema,
  TaskAddTagRequestSchema,
  TaskCompactSchema,
  TaskDuplicateRequestSchema,
  TaskRemoveFollowersRequestSchema,
  TaskRemoveProjectRequestSchema,
  TaskRemoveTagRequestSchema,
  TaskRequestSchema,
  TaskResponseSchema,
  TaskSetParentRequestSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    describeRoute({
      description:
        'Returns the compact task records for some filtered set of tasks. Use one or more of the parameters provided to filter the tasks returned. You must specify a `project` or `tag` if you do not specify `assignee` and `workspace`.\n\nFor more complex task retrieval, use [workspaces/{workspace_gid}/tasks/search](/docs/search-tasks-in-a-workspace).',
      operationId: 'getTasks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
            },
          },
          description: 'Successfully retrieved requested tasks.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get multiple tasks',
      tags: ['Tasks'],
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
        assignee: z.string().exactOptional(),
        project: z.string().exactOptional(),
        section: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        completed_since: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2012-02-22T02:06:58.158Z'] })
          .exactOptional(),
        modified_since: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    describeRoute({
      description:
        'Creating a new task is as easy as POSTing to the `/tasks` endpoint with a\ndata block containing the fields you’d like to set on the task. Any\nunspecified fields will take on default values.\n\nEvery task is required to be created in a specific workspace, and this\nworkspace cannot be changed once set. The workspace need not be set\nexplicitly if you specify `projects` or a `parent` task instead.',
      operationId: 'createTask',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TaskResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully created a new task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a task',
      tags: ['Tasks'],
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
      }),
    ),
    validator('json', z.object({ data: TaskRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_gid',
    describeRoute({
      description: 'Returns the complete task record for a single task.',
      operationId: 'getTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TaskResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully retrieved the specified task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    '/tasks/:task_gid',
    describeRoute({
      description:
        'A specific, existing task can be updated by making a PUT request on the\nURL for that task. Only the fields provided in the `data` block will be\nupdated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated task record.',
      operationId: 'updateTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TaskResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully updated the specified task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Update a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: TaskRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/:task_gid',
    describeRoute({
      description:
        'A specific, existing task can be deleted by making a DELETE request on\nthe URL for that task. Deleted tasks go into the “trash” of the user\nmaking the delete request. Tasks can be recovered from the trash within a\nperiod of 30 days; afterward they are completely removed from the system.\n\nReturns an empty data record.',
      operationId: 'deleteTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully deleted the specified task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Delete a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
  .post(
    '/tasks/:task_gid/addDependencies',
    describeRoute({
      description:
        'Marks a set of tasks as dependencies of this task, if they are not already dependencies. *A task can have at most 30 dependents and dependencies combined*.',
      operationId: 'addDependenciesForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully set the specified dependencies on the task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Set dependencies for a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: ModifyDependenciesRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:task_gid/addDependents',
    describeRoute({
      description:
        'Marks a set of tasks as dependents of this task, if they are not already dependents. *A task can have at most 30 dependents and dependencies combined*.',
      operationId: 'addDependentsForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully set the specified dependents on the given task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Set dependents for a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: ModifyDependentsRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:task_gid/addFollowers',
    describeRoute({
      description:
        'Adds followers to a task. Returns an empty data block.\nEach task can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated task record, described above.',
      operationId: 'addFollowersForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TaskResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully added the specified followers to the task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Add followers to a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: TaskAddFollowersRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:task_gid/addProject',
    describeRoute({
      description:
        'Adds the task to the specified project, in the optional location\nspecified. If no location arguments are given, the task will be added to\nthe end of the project.\n\n`addProject` can also be used to reorder a task within a project or\nsection that already contains it.\n\nAt most one of `insert_before`, `insert_after`, or `section` should be\nspecified. Inserting into a section in an non-order-dependent way can be\ndone by specifying section, otherwise, to insert within a section in a\nparticular place, specify `insert_before` or `insert_after` and a task\nwithin the section to anchor the position of this task.\n\nReturns an empty data block.',
      operationId: 'addProjectForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully added the specified project to the task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Add a project to a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: TaskAddProjectRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:task_gid/addTag',
    describeRoute({
      description: 'Adds a tag to a task. Returns an empty data block.',
      operationId: 'addTagForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully added the specified tag to the task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Add a tag to a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: TaskAddTagRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_gid/dependencies',
    describeRoute({
      description: 'Returns the compact representations of all of the dependencies of a task.',
      operationId: 'getDependenciesForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
            },
          },
          description: "Successfully retrieved the specified task's dependencies.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get dependencies from a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    '/tasks/:task_gid/dependents',
    describeRoute({
      description: 'Returns the compact representations of all of the dependents of a task.',
      operationId: 'getDependentsForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
            },
          },
          description: 'Successfully retrieved the specified dependents of the task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get dependents from a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    '/tasks/:task_gid/duplicate',
    describeRoute({
      description: 'Creates and returns a job that will asynchronously handle the duplication.',
      operationId: 'duplicateTask',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: JobCompactSchema.exactOptional() })),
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
      summary: 'Duplicate a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: TaskDuplicateRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_gid/projects',
    describeRoute({
      description: 'Returns a compact representation of all of the projects the task is in.',
      operationId: 'getProjectsForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(ProjectCompactSchema).exactOptional() })),
            },
          },
          description: 'Successfully retrieved the projects for the given task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get projects a task is in',
      tags: ['Projects'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    '/tasks/:task_gid/removeDependencies',
    describeRoute({
      description: 'Unlinks a set of dependencies from this task.',
      operationId: 'removeDependenciesForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully unlinked the dependencies from the specified task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Unlink dependencies from a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: ModifyDependenciesRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:task_gid/removeDependents',
    describeRoute({
      description: 'Unlinks a set of dependents from this task.',
      operationId: 'removeDependentsForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully unlinked the specified tasks as dependents.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Unlink dependents from a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: ModifyDependentsRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:task_gid/removeFollowers',
    describeRoute({
      description:
        'Removes each of the specified followers from the task if they are following. Returns the complete, updated record for the affected task.',
      operationId: 'removeFollowerForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TaskResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully removed the specified followers from the task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Remove followers from a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: TaskRemoveFollowersRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:task_gid/removeProject',
    describeRoute({
      description:
        'Removes the task from the specified project. The task will still exist in\nthe system, but it will not be in the project anymore.\n\nReturns an empty data block.',
      operationId: 'removeProjectForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully removed the specified project from the task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Remove a project from a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: TaskRemoveProjectRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:task_gid/removeTag',
    describeRoute({
      description: 'Removes a tag from a task. Returns an empty data block.',
      operationId: 'removeTagForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: EmptyResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully removed the specified tag from the task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Remove a tag from a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: TaskRemoveTagRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:task_gid/setParent',
    describeRoute({
      description:
        'parent, or no parent task at all. Returns an empty data block. When using `insert_before` and `insert_after`, at most one of those two options can be specified, and they must already be subtasks of the parent.',
      operationId: 'setParentForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TaskResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully changed the parent of the specified subtask.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Set the parent of a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: TaskSetParentRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_gid/stories',
    describeRoute({
      description: 'Returns the compact records for all stories on the task.',
      operationId: 'getStoriesForTask',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({ data: z.any().exactOptional() })) },
          },
          description: "Successfully retrieved the specified task's stories.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get stories from a task',
      tags: ['Stories'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    '/tasks/:task_gid/stories',
    describeRoute({
      description:
        'Adds a story to a task. This endpoint currently only allows for comment\nstories to be created. The comment will be authored by the currently\nauthenticated user, and timestamped when the server receives the request.\n\nReturns the full record for the new story added to the task.',
      operationId: 'createStoryForTask',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: StoryResponseSchema.exactOptional() })),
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
      summary: 'Create a story on a task',
      tags: ['Stories'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: StoryBaseSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_gid/subtasks',
    describeRoute({
      description: 'Returns a compact representation of all of the subtasks of a task.',
      operationId: 'getSubtasksForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TaskCompactSchema).exactOptional() })),
            },
          },
          description: "Successfully retrieved the specified task's subtasks.",
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get subtasks from a task',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    '/tasks/:task_gid/subtasks',
    describeRoute({
      description:
        'Creates a new subtask and adds it to the parent task. Returns the full record for the newly created subtask.',
      operationId: 'createSubtaskForTask',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: TaskResponseSchema.exactOptional() })),
            },
          },
          description: 'Successfully created the specified subtask.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Create a subtask',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
    validator('json', z.object({ data: TaskRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:task_gid/tags',
    describeRoute({
      description: 'Get a compact representation of all of the tags the task has.',
      operationId: 'getTagsForTask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.array(TagCompactSchema).exactOptional() })),
            },
          },
          description: 'Successfully retrieved the tags for the given task.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: "Get a task's tags",
      tags: ['Tags'],
    }),
    validator('param', z.object({ task_gid: z.string() })),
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
