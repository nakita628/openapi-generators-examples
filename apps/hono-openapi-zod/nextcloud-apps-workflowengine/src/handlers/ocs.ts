import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CheckSchema, OCSMetaSchema, RuleSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global',
    describeRoute({
      operationId: 'global_workflows-index',
      summary: 'Retrieve all configured workflow rules',
      description: 'This endpoint requires admin access',
      tags: ['global_workflows'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'List of workflows returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.record(z.string(), z.array(RuleSchema)),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global',
    describeRoute({
      operationId: 'global_workflows-create',
      summary: 'Create a workflow',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['global_workflows'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Workflow created',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Thrown when a check or check value is invalid',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Operation class to execute' }),
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation class to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    describeRoute({
      operationId: 'global_workflows-show',
      summary: 'Retrieve a specific workflow',
      description: 'This endpoint requires admin access',
      tags: ['global_workflows'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Workflow returned or empty array if the ID is unknown in the scope',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.union([RuleSchema, z.array(z.any()).max(0)]),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    describeRoute({
      operationId: 'global_workflows-update',
      summary: 'Modify a workflow',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['global_workflows'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Workflow updated',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Thrown when a check or check value is invalid',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Thrown when workflow is from a different scope',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation action to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    describeRoute({
      operationId: 'global_workflows-destroy',
      summary: 'Delete a workflow',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['global_workflows'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Workflow deleted',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Thrown when workflow is from a different scope',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user',
    describeRoute({
      operationId: 'user_workflows-index',
      summary: 'Retrieve all configured workflow rules',
      tags: ['user_workflows'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'List of workflows returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.record(z.string(), z.array(RuleSchema)),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user',
    describeRoute({
      operationId: 'user_workflows-create',
      summary: 'Create a workflow',
      description: 'This endpoint requires password confirmation',
      tags: ['user_workflows'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Workflow created',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Thrown when a check or check value is invalid',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Operation class to execute' }),
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation class to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    describeRoute({
      operationId: 'user_workflows-show',
      summary: 'Retrieve a specific workflow',
      tags: ['user_workflows'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Workflow returned or empty array if the ID is unknown in the scope',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.union([RuleSchema, z.array(z.any()).max(0)]),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    describeRoute({
      operationId: 'user_workflows-update',
      summary: 'Modify a workflow',
      description: 'This endpoint requires password confirmation',
      tags: ['user_workflows'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Workflow updated',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Thrown when a check or check value is invalid',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Thrown when workflow is from a different scope',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Name of the workflow rule' }),
        checks: z
          .array(CheckSchema)
          .meta({ description: 'List of conditions that need to apply for the rule to match' }),
        operation: z.string().meta({ description: 'Operation action to execute on match' }),
        entity: z.string().meta({ description: 'The matched entity' }),
        events: z
          .array(z.string().min(1))
          .meta({ description: 'The list of events on which the rule should be validated' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    describeRoute({
      operationId: 'user_workflows-destroy',
      summary: 'Delete a workflow',
      description: 'This endpoint requires password confirmation',
      tags: ['user_workflows'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Workflow deleted',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Thrown when workflow is from a different scope',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
