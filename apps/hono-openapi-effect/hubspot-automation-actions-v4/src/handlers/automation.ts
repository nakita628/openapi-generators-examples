import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  CollectionResponsePublicActionDefinitionForwardPagingSchema,
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(PublicActionDefinitionSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicActionDefinitionEggSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(PublicActionDefinitionSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(PublicActionDefinitionSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicActionDefinitionPatchSchema)),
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
                Schema.toStandardSchemaV1(
                  CollectionResponsePublicActionFunctionIdentifierNoPagingSchema,
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(PublicActionFunctionSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(PublicActionFunctionIdentifierSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(PublicActionFunctionSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(PublicActionFunctionIdentifierSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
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
                Schema.toStandardSchemaV1(PublicActionDefinitionRequiresObjectResponseSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublicActionDefinitionRequiresObjectRequestSchema)),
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
                Schema.toStandardSchemaV1(
                  CollectionResponsePublicActionRevisionForwardPagingSchema,
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(PublicActionRevisionSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          revisionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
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
    validator('json', Schema.toStandardSchemaV1(BatchInputCallbackCompletionBatchRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ callbackId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CallbackCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
