import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchInputCallbackCompletionBatchRequestSchema,
  CallbackCompletionRequestSchema,
  CollectionResponsePublicActionDefinitionForwardPagingSchema,
  CollectionResponsePublicActionFunctionIdentifierNoPagingSchema,
  CollectionResponsePublicActionRevisionForwardPagingSchema,
  PublicActionDefinitionSchema,
  PublicActionDefinitionEggSchema,
  PublicActionDefinitionPatchSchema,
  PublicActionDefinitionRequiresObjectRequestSchema,
  PublicActionDefinitionRequiresObjectResponseSchema,
  PublicActionFunctionSchema,
  PublicActionFunctionIdentifierSchema,
  PublicActionRevisionSchema,
  ErrorResponse,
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

export const automationHandler = new Hono()
  .get(
    '/automation/actions/2026-09/:appId',
    describeRoute({
      tags: ['Definitions'],
      summary: 'Retrieve custom action definitions',
      description: 'Retrieve custom workflow action definitions by app ID.',
      operationId: 'get-/automation/actions/2026-09/{appId}_getPage',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponsePublicActionDefinitionForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          archived: Type.Optional(
            Codec(
              Type.String({
                examples: [null],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/2026-09/:appId',
    describeRoute({
      tags: ['Definitions'],
      summary: 'Create a new custom action definition',
      description: 'Create a new custom workflow action.',
      operationId: 'post-/automation/actions/2026-09/{appId}_create',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              description: 'URL of the newly created resource',
              style: 'simple',
              explode: false,
              schema: { type: 'string', example: null },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicActionDefinitionSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PublicActionDefinitionEggSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId',
    describeRoute({
      tags: ['Definitions'],
      summary: 'Retrieve a custom action definition',
      description: 'Retrieve a custom workflow action definition by ID.',
      operationId: 'get-/automation/actions/2026-09/{appId}/{definitionId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicActionDefinitionSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          archived: Type.Optional(
            Codec(
              Type.String({
                examples: [null],
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId',
    describeRoute({
      tags: ['Definitions'],
      summary: 'Delete an action definition',
      description: 'Delete an action definition by ID.',
      operationId: 'delete-/automation/actions/2026-09/{appId}/{definitionId}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automation/actions/2026-09/:appId/:definitionId',
    describeRoute({
      tags: ['Definitions'],
      summary: 'Update an existing action definition',
      description: 'Update an existing action definition by ID.',
      operationId: 'patch-/automation/actions/2026-09/{appId}/{definitionId}_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicActionDefinitionSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PublicActionDefinitionPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions',
    describeRoute({
      tags: ['Functions'],
      summary: 'Retrieve functions for a given definition',
      description: 'Retrieve all functions included in a definition.',
      operationId: 'get-/automation/actions/2026-09/{appId}/{definitionId}/functions_getPage',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponsePublicActionFunctionIdentifierNoPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    describeRoute({
      tags: ['Functions'],
      summary: 'Retrieve functions by a type for a given definition',
      description: 'Retrieve functions of a specific type for a given definition.',
      operationId:
        'get-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}_getByFunctionType',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicActionFunctionSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
          functionType: Type.Union(
            [
              Type.Literal('POST_ACTION_EXECUTION'),
              Type.Literal('POST_FETCH_OPTIONS'),
              Type.Literal('PRE_ACTION_EXECUTION'),
              Type.Literal('PRE_FETCH_OPTIONS'),
            ],
            { examples: [null] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    describeRoute({
      tags: ['Functions'],
      summary: 'Insert a function for a definition',
      description: 'Add a function for a given definition.',
      operationId:
        'put-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}_createOrReplaceByFunctionType',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicActionFunctionIdentifierSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
          functionType: Type.Union(
            [
              Type.Literal('POST_ACTION_EXECUTION'),
              Type.Literal('POST_FETCH_OPTIONS'),
              Type.Literal('PRE_ACTION_EXECUTION'),
              Type.Literal('PRE_FETCH_OPTIONS'),
            ],
            { examples: [null] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    describeRoute({
      tags: ['Functions'],
      summary: 'Delete a function for a definition',
      description: 'Delete a function within a given definition.',
      operationId:
        'delete-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}_archiveByFunctionType',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
          functionType: Type.Union(
            [
              Type.Literal('POST_ACTION_EXECUTION'),
              Type.Literal('POST_FETCH_OPTIONS'),
              Type.Literal('PRE_ACTION_EXECUTION'),
              Type.Literal('PRE_FETCH_OPTIONS'),
            ],
            { examples: [null] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    describeRoute({
      tags: ['Functions'],
      summary: 'Retrieve a function from a given definition',
      description: 'Retrieve a specific function from a given definition.',
      operationId:
        'get-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicActionFunctionSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
          functionId: Type.String({ examples: [null] }),
          functionType: Type.Union(
            [
              Type.Literal('POST_ACTION_EXECUTION'),
              Type.Literal('POST_FETCH_OPTIONS'),
              Type.Literal('PRE_ACTION_EXECUTION'),
              Type.Literal('PRE_FETCH_OPTIONS'),
            ],
            { examples: [null] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    describeRoute({
      tags: ['Functions'],
      summary: 'Update a function for a definition',
      description: 'Update a function for a given definition by ID.',
      operationId:
        'put-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}_createOrReplace',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicActionFunctionIdentifierSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
          functionId: Type.String({ examples: [null] }),
          functionType: Type.Union(
            [
              Type.Literal('POST_ACTION_EXECUTION'),
              Type.Literal('POST_FETCH_OPTIONS'),
              Type.Literal('PRE_ACTION_EXECUTION'),
              Type.Literal('PRE_FETCH_OPTIONS'),
            ],
            { examples: [null] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    describeRoute({
      tags: ['Functions'],
      summary: 'Archive a function for a definition',
      description: 'Archive a function for a specific definition.',
      operationId:
        'delete-/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
          functionId: Type.String({ examples: [null] }),
          functionType: Type.Union(
            [
              Type.Literal('POST_ACTION_EXECUTION'),
              Type.Literal('POST_FETCH_OPTIONS'),
              Type.Literal('PRE_ACTION_EXECUTION'),
              Type.Literal('PRE_FETCH_OPTIONS'),
            ],
            { examples: [null] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    describeRoute({
      tags: ['Definitions'],
      summary: 'Retrieve the object requirement status for a custom action definition.',
      description: 'Retrieve whether a custom action definition requires an object.',
      operationId:
        'get-/automation/actions/2026-09/{appId}/{definitionId}/requires-object_/automation/v4/actions/{appId}/{definitionId}/requires-object',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(PublicActionDefinitionRequiresObjectResponseSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    describeRoute({
      tags: ['Definitions'],
      summary: 'Set the object requirement for a custom action definition.',
      description: 'Set whether a custom action definition requires an object.',
      operationId:
        'post-/automation/actions/2026-09/{appId}/{definitionId}/requires-object_/automation/v4/actions/{appId}/{definitionId}/requires-object',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PublicActionDefinitionRequiresObjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions',
    describeRoute({
      tags: ['Revisions'],
      summary: 'Retrieve revisions for a given definition',
      description: 'Retrieve the versions of a definition by ID.',
      operationId: 'get-/automation/actions/2026-09/{appId}/{definitionId}/revisions_getPage',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CollectionResponsePublicActionRevisionForwardPagingSchema),
              ),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ examples: [null] })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions/:revisionId',
    describeRoute({
      tags: ['Revisions'],
      summary: 'Retrieve a specific revision of a definition',
      description: 'Retrieve a specific revision of a definition by revision ID.',
      operationId:
        'get-/automation/actions/2026-09/{appId}/{definitionId}/revisions/{revisionId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicActionRevisionSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          definitionId: Type.String({ examples: [null] }),
          revisionId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/callbacks/2026-09/complete',
    describeRoute({
      tags: ['Callbacks'],
      summary: 'Complete a batch of callbacks',
      description: 'Complete a batch of blocked action executions.',
      operationId: 'post-/automation/actions/callbacks/2026-09/complete_completeBatch',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['workflows.all.publish'] },
        { oauth2: ['workflows.trigger'] },
        { oauth2: ['workflows.all.trigger'] },
        { oauth2: ['workflows.write'] },
        { oauth2: ['workflows.all.write'] },
        { oauth2: ['workflows.publish'] },
        { oauth2: ['workflows.delete'] },
        { oauth2: ['workflows.all.delete'] },
        { oauth2: ['workflows.all.read'] },
        { oauth2: ['workflows.read'] },
      ],
    }),
    validator('json', toStandardSchemaV1(BatchInputCallbackCompletionBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/callbacks/2026-09/:callbackId/complete',
    describeRoute({
      tags: ['Callbacks'],
      summary: 'Completes a callback',
      description: 'Complete a specific blocked action execution by ID.',
      operationId: 'post-/automation/actions/callbacks/2026-09/{callbackId}/complete_complete',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['workflows.all.publish'] },
        { oauth2: ['workflows.trigger'] },
        { oauth2: ['workflows.all.trigger'] },
        { oauth2: ['workflows.write'] },
        { oauth2: ['workflows.all.write'] },
        { oauth2: ['workflows.publish'] },
        { oauth2: ['workflows.delete'] },
        { oauth2: ['workflows.all.delete'] },
        { oauth2: ['workflows.all.read'] },
        { oauth2: ['workflows.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ callbackId: Type.String({ examples: [null] }) })),
    ),
    validator('json', toStandardSchemaV1(CallbackCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
