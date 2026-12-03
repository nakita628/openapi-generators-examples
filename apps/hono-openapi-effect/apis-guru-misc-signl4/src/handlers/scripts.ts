import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorResponseContentSchema,
  InventoryScriptInfoSchema,
  ScriptInstanceCustomUserDataSchema,
  ScriptInstanceDetailsSchema,
} from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts/instances',
    describeRoute({
      description: 'Returns all script instances in the subscription.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ScriptInstanceDetailsSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ScriptInstanceDetailsSchema)),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ScriptInstanceDetailsSchema)),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required information could not be found in the request/claims.',
        },
      },
      summary: 'Returns all script instances of the SIGNL4 team',
      tags: ['Scripts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances',
    describeRoute({
      description: 'Creates a new script instance of the script specified in the request body.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
          },
          description: 'Existing script instance was updated as specified in body.',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
          },
          description: 'New script instance was updated as specified in body.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'An internal error has occurred during instance creation.',
        },
      },
      summary: 'Creates a new script instance in the in the SIGNL4 team.',
      tags: ['Scripts'],
    }),
    validator('json', Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/instances/:instanceId',
    describeRoute({
      description: 'Gets the script instance specified by the passed instance id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required entities could not be found in the database or in memory.',
        },
      },
      summary:
        'Returns all information about a given script instance which includes its runtime status.',
      tags: ['Scripts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId',
    describeRoute({
      description: 'Updates the specified script instance.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'An internal error has occurred during instance creation.',
        },
      },
      summary:
        'Updates a given script instance, typically used for updating the configuration of a script.',
      tags: ['Scripts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/instances/:instanceId',
    describeRoute({
      description: 'Gets the script instance specified by the passed instance id.',
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required entities could not be found in the database or in memory.',
        },
      },
      summary: 'Deletes a script instance.',
      tags: ['Scripts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId/data',
    describeRoute({
      description: 'Updates the specified script instance.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'An internal error has occurred during instance creation.',
        },
      },
      summary: 'Updates custom data of a given script instance which includes its display name.',
      tags: ['Scripts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ScriptInstanceCustomUserDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/disable',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Disables a given script instance.',
      tags: ['Scripts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/enable',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Enables a script instance.',
      tags: ['Scripts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/inventory',
    describeRoute({
      description:
        'Returns all available inventory scripts which can be added to a SIGNL4 subscription.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InventoryScriptInfoSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InventoryScriptInfoSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InventoryScriptInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'An internal error orccurred while loading all inventory scripts.',
        },
      },
      summary:
        'Returns all available inventory scripts which can be added to a SIGNL4 subscription.',
      tags: ['Scripts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/inventory/parsed',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InventoryScriptInfoSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InventoryScriptInfoSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(InventoryScriptInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Returns all inventory scripts.',
      tags: ['Scripts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/inventory/parsed/:scriptId',
    describeRoute({
      description: 'Gets the script specified by the passed script id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ScriptInstanceDetailsSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required entities could not be found in the database or in memory.',
        },
      },
      summary: 'Returns an inventory script by its id.',
      tags: ['Scripts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
