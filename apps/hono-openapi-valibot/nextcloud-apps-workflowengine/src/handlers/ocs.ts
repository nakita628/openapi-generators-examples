import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.record(v.string(), v.array(RuleSchema)),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Thrown when a check or check value is invalid',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Operation class to execute'),
        ),
        name: v.pipe(v.string(), v.description('Name of the workflow rule')),
        checks: v.pipe(
          v.array(CheckSchema),
          v.description('List of conditions that need to apply for the rule to match'),
        ),
        operation: v.pipe(v.string(), v.description('Operation class to execute on match')),
        entity: v.pipe(v.string(), v.description('The matched entity')),
        events: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('The list of events on which the rule should be validated'),
        ),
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
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([RuleSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Thrown when a check or check value is invalid',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Thrown when workflow is from a different scope',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Name of the workflow rule')),
        checks: v.pipe(
          v.array(CheckSchema),
          v.description('List of conditions that need to apply for the rule to match'),
        ),
        operation: v.pipe(v.string(), v.description('Operation action to execute on match')),
        entity: v.pipe(v.string(), v.description('The matched entity')),
        events: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('The list of events on which the rule should be validated'),
        ),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Thrown when workflow is from a different scope',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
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
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.record(v.string(), v.array(RuleSchema)),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Thrown when a check or check value is invalid',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Operation class to execute'),
        ),
        name: v.pipe(v.string(), v.description('Name of the workflow rule')),
        checks: v.pipe(
          v.array(CheckSchema),
          v.description('List of conditions that need to apply for the rule to match'),
        ),
        operation: v.pipe(v.string(), v.description('Operation class to execute on match')),
        entity: v.pipe(v.string(), v.description('The matched entity')),
        events: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('The list of events on which the rule should be validated'),
        ),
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
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.union([RuleSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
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
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Thrown when a check or check value is invalid',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Thrown when workflow is from a different scope',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Name of the workflow rule')),
        checks: v.pipe(
          v.array(CheckSchema),
          v.description('List of conditions that need to apply for the rule to match'),
        ),
        operation: v.pipe(v.string(), v.description('Operation action to execute on match')),
        entity: v.pipe(v.string(), v.description('The matched entity')),
        events: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('The list of events on which the rule should be validated'),
        ),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Thrown when workflow is from a different scope',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
