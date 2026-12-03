import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TaskSchema, TaskListSchema, TaskListsSchema, TasksSchema } from '../components'

export const tasksHandler = new Hono()
  .post(
    '/tasks/v1/lists/:tasklist/clear',
    describeRoute({
      description:
        "Clears all completed tasks from the specified task list. The affected tasks will be marked as 'hidden' and no longer be returned by default when retrieving all tasks for a task list.",
      operationId: 'tasks.tasks.clear',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
      tags: ['tasks'],
    }),
    validator('param', z.object({ tasklist: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/v1/lists/:tasklist/tasks',
    describeRoute({
      description: 'Returns all tasks in the specified task list.',
      operationId: 'tasks.tasks.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TasksSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks.readonly'],
        },
      ],
      tags: ['tasks'],
    }),
    validator('param', z.object({ tasklist: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        completedMax: z.string().exactOptional(),
        completedMin: z.string().exactOptional(),
        dueMax: z.string().exactOptional(),
        dueMin: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        showCompleted: z.stringbool().exactOptional(),
        showDeleted: z.stringbool().exactOptional(),
        showHidden: z.stringbool().exactOptional(),
        updatedMin: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/v1/lists/:tasklist/tasks',
    describeRoute({
      description: 'Creates a new task on the specified task list.',
      operationId: 'tasks.tasks.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
      tags: ['tasks'],
    }),
    validator('param', z.object({ tasklist: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    ),
    validator('json', TaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/v1/lists/:tasklist/tasks/:task',
    describeRoute({
      description: 'Returns the specified task.',
      operationId: 'tasks.tasks.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks.readonly'],
        },
      ],
      tags: ['tasks'],
    }),
    validator('param', z.object({ tasklist: z.string(), task: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/v1/lists/:tasklist/tasks/:task',
    describeRoute({
      description: 'Updates the specified task.',
      operationId: 'tasks.tasks.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
      tags: ['tasks'],
    }),
    validator('param', z.object({ tasklist: z.string(), task: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', TaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/v1/lists/:tasklist/tasks/:task',
    describeRoute({
      description: 'Deletes the specified task from the task list.',
      operationId: 'tasks.tasks.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
      tags: ['tasks'],
    }),
    validator('param', z.object({ tasklist: z.string(), task: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/v1/lists/:tasklist/tasks/:task',
    describeRoute({
      description: 'Updates the specified task. This method supports patch semantics.',
      operationId: 'tasks.tasks.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
      tags: ['tasks'],
    }),
    validator('param', z.object({ tasklist: z.string(), task: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', TaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/v1/lists/:tasklist/tasks/:task/move',
    describeRoute({
      description:
        'Moves the specified task to another position in the task list. This can include putting it as a child task under a new parent and/or move it to a different position among its sibling tasks.',
      operationId: 'tasks.tasks.move',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
      tags: ['tasks'],
    }),
    validator('param', z.object({ tasklist: z.string(), task: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/v1/users/@me/lists',
    describeRoute({
      description: "Returns all the authenticated user's task lists.",
      operationId: 'tasks.tasklists.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskListsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks.readonly'],
        },
      ],
      tags: ['tasklists'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/v1/users/@me/lists',
    describeRoute({
      description: "Creates a new task list and adds it to the authenticated user's task lists.",
      operationId: 'tasks.tasklists.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
      tags: ['tasklists'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', TaskListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/v1/users/@me/lists/:tasklist',
    describeRoute({
      description: "Returns the authenticated user's specified task list.",
      operationId: 'tasks.tasklists.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks.readonly'],
        },
      ],
      tags: ['tasklists'],
    }),
    validator('param', z.object({ tasklist: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/v1/users/@me/lists/:tasklist',
    describeRoute({
      description: "Updates the authenticated user's specified task list.",
      operationId: 'tasks.tasklists.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
      tags: ['tasklists'],
    }),
    validator('param', z.object({ tasklist: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', TaskListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks/v1/users/@me/lists/:tasklist',
    describeRoute({
      description: "Deletes the authenticated user's specified task list.",
      operationId: 'tasks.tasklists.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
      tags: ['tasklists'],
    }),
    validator('param', z.object({ tasklist: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/v1/users/@me/lists/:tasklist',
    describeRoute({
      description:
        "Updates the authenticated user's specified task list. This method supports patch semantics.",
      operationId: 'tasks.tasklists.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/tasks'],
          Oauth2c: ['https://www.googleapis.com/auth/tasks'],
        },
      ],
      tags: ['tasklists'],
    }),
    validator('param', z.object({ tasklist: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', TaskListSchema),
    (c) => { throw new Error('Not implemented') },
  )
