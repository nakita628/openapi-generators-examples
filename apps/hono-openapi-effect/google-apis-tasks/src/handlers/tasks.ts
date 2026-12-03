import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TasksSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          completedMax: Schema.optionalKey(Schema.String),
          completedMin: Schema.optionalKey(Schema.String),
          dueMax: Schema.optionalKey(Schema.String),
          dueMin: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          showCompleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          showDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          showHidden: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          updatedMin: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/v1/lists/:tasklist/tasks/:task',
    describeRoute({
      description: 'Returns the specified task.',
      operationId: 'tasks.tasks.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String, task: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String, task: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String, task: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String, task: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String, task: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskListsSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskListSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/v1/users/@me/lists/:tasklist',
    describeRoute({
      description: "Returns the authenticated user's specified task list.",
      operationId: 'tasks.tasklists.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskListSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskListSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskListSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskListSchema)) },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tasklist: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
