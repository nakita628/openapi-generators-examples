import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesScriptSchema,
  TypesNameSchema,
  TypesStoredScriptSchema,
  GlobalScriptsPainlessExecutePainlessContextSchema,
  GlobalScriptsPainlessExecutePainlessContextSetupSchema,
  PutScript200Response,
  ScriptsPainlessExecute200Response,
} from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/_scripts/:id',
    describeRoute({
      tags: ['script'],
      summary: 'Get a script or search template',
      description:
        'Retrieves a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'get-script',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  _id: TypesIdSchema,
                  found: z.boolean(),
                  script: TypesStoredScriptSchema.exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id',
    describeRoute({
      tags: ['script'],
      summary: 'Create or update a script or search template',
      description:
        'Creates or updates a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'More about searching templates',
        url: 'https://www.elastic.co/docs/solutions/search/search-templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/create-stored-script-api.html',
      },
      operationId: 'put-script',
      responses: { '200': PutScript200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        context: TypesNameSchema.exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        script: TypesStoredScriptSchema.meta({
          description: 'The script or search template, its parameters, and its language.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id',
    describeRoute({
      tags: ['script'],
      summary: 'Create or update a script or search template',
      description:
        'Creates or updates a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'More about searching templates',
        url: 'https://www.elastic.co/docs/solutions/search/search-templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/create-stored-script-api.html',
      },
      operationId: 'put-script-1',
      responses: { '200': PutScript200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        context: TypesNameSchema.exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        script: TypesStoredScriptSchema.meta({
          description: 'The script or search template, its parameters, and its language.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_scripts/:id',
    describeRoute({
      tags: ['script'],
      summary: 'Delete a script or search template',
      description:
        'Deletes a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'delete-script',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(TypesAcknowledgedResponseBaseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ id: TypesIdSchema })),
    validator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_scripts/:id/:context',
    describeRoute({
      tags: ['script'],
      summary: 'Create or update a script or search template',
      description:
        'Creates or updates a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'More about searching templates',
        url: 'https://www.elastic.co/docs/solutions/search/search-templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/create-stored-script-api.html',
      },
      operationId: 'put-script-2',
      responses: { '200': PutScript200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema, context: TypesNameSchema })),
    validator(
      'query',
      z.object({
        context: TypesNameSchema.exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        script: TypesStoredScriptSchema.meta({
          description: 'The script or search template, its parameters, and its language.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/:id/:context',
    describeRoute({
      tags: ['script'],
      summary: 'Create or update a script or search template',
      description:
        'Creates or updates a stored script or search template.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      externalDocs: {
        description: 'More about searching templates',
        url: 'https://www.elastic.co/docs/solutions/search/search-templates',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/create-stored-script-api.html',
      },
      operationId: 'put-script-3',
      responses: { '200': PutScript200Response },
    }),
    validator('param', z.object({ id: TypesIdSchema, context: TypesNameSchema })),
    validator(
      'query',
      z.object({
        context: TypesNameSchema.exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        script: TypesStoredScriptSchema.meta({
          description: 'The script or search template, its parameters, and its language.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_scripts/painless/_execute',
    describeRoute({
      tags: ['script'],
      summary: 'Run a script',
      description:
        "Runs a script and returns a result.\nUse this API to build and test scripts, such as when defining a script for a runtime field.\nThis API requires very few dependencies and is especially useful if you don't have permissions to write documents on a cluster.\n\nThe API uses several _contexts_, which control how scripts are run, what variables are available at runtime, and what the return type is.\n\nEach context requires a script, but additional parameters depend on the context you're using for that script.",
      operationId: 'scripts-painless-execute',
      responses: { '200': ScriptsPainlessExecute200Response },
    }),
    validator(
      'json',
      z.object({
        context: GlobalScriptsPainlessExecutePainlessContextSchema.default('painless_test')
          .meta({
            description:
              'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          })
          .exactOptional(),
        context_setup: GlobalScriptsPainlessExecutePainlessContextSetupSchema.meta({
          description:
            'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
        }).exactOptional(),
        script: TypesScriptSchema.meta({
          description: 'The Painless script to run.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_scripts/painless/_execute',
    describeRoute({
      tags: ['script'],
      summary: 'Run a script',
      description:
        "Runs a script and returns a result.\nUse this API to build and test scripts, such as when defining a script for a runtime field.\nThis API requires very few dependencies and is especially useful if you don't have permissions to write documents on a cluster.\n\nThe API uses several _contexts_, which control how scripts are run, what variables are available at runtime, and what the return type is.\n\nEach context requires a script, but additional parameters depend on the context you're using for that script.",
      operationId: 'scripts-painless-execute-1',
      responses: { '200': ScriptsPainlessExecute200Response },
    }),
    validator(
      'json',
      z.object({
        context: GlobalScriptsPainlessExecutePainlessContextSchema.default('painless_test')
          .meta({
            description:
              'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          })
          .exactOptional(),
        context_setup: GlobalScriptsPainlessExecutePainlessContextSetupSchema.meta({
          description:
            'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
        }).exactOptional(),
        script: TypesScriptSchema.meta({
          description: 'The Painless script to run.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
