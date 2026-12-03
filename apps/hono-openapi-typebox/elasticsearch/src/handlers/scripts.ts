import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesScriptSchema,
  TypesNameSchema,
  TypesStoredScriptSchema,
  GlobalScriptsPainlessExecutePainlessContextSchema,
  GlobalScriptsPainlessExecutePainlessContextSetupSchema,
  PutScript200Response,
  ScriptsPainlessExecute200Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    _id: TypesIdSchema,
                    found: Type.Boolean(),
                    script: Type.Optional(TypesStoredScriptSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(TypesNameSchema),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ script: TypesStoredScriptSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(TypesNameSchema),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ script: TypesStoredScriptSchema }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TypesIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TypesIdSchema, context: TypesNameSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(TypesNameSchema),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ script: TypesStoredScriptSchema }))),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TypesIdSchema, context: TypesNameSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(TypesNameSchema),
          master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
          timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ script: TypesStoredScriptSchema }))),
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
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(
            Type.Intersect([GlobalScriptsPainlessExecutePainlessContextSchema], {
              default: 'painless_test',
              description:
                'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
            }),
          ),
          context_setup: Type.Optional(GlobalScriptsPainlessExecutePainlessContextSetupSchema),
          script: Type.Optional(TypesScriptSchema),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(
            Type.Intersect([GlobalScriptsPainlessExecutePainlessContextSchema], {
              default: 'painless_test',
              description:
                'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
            }),
          ),
          context_setup: Type.Optional(GlobalScriptsPainlessExecutePainlessContextSetupSchema),
          script: Type.Optional(TypesScriptSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
