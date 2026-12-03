import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IssueTypeSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerChannelsSchema,
  IssueTriggerSchema,
  IssueTriggerPaginatedResultSchema,
  APIErrorResponseSchema,
  DeletedIssueTriggerResponseSchema,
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

export const issueTriggersHandler = new Hono()
  .get(
    '/issue-triggers',
    describeRoute({
      operationId: 'getIssueTriggers',
      summary: 'Get issue triggers',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'List of issue triggers',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IssueTriggerPaginatedResultSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ maxLength: 255, description: 'Filter by issue trigger name' }),
          ),
          type: Type.Optional(Type.Union([IssueTypeSchema, Type.Array(IssueTypeSchema)])),
          disabled_at: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                Type.Object(
                  {
                    gt: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    gte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    le: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    lte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    any: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ],
              { description: 'Date when the issue trigger was disabled' },
            ),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.Literal('created_at'), Type.Literal('type')]),
                Type.Array(Type.Union([Type.Literal('created_at'), Type.Literal('type')]), {
                  minItems: 2,
                  maxItems: 2,
                }),
              ],
              { description: 'Sort key(s)' },
            ),
          ),
          dir: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
                Type.Array(Type.Union([Type.Literal('asc'), Type.Literal('desc')]), {
                  minItems: 2,
                  maxItems: 2,
                }),
              ],
              { description: 'Sort direction(s)' },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 255,
                () => 'must be <= 255',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers',
    describeRoute({
      operationId: 'upsertIssueTrigger',
      summary: 'Create or update an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            type: IssueTypeSchema,
            configs: Type.Optional(
              Type.Union(
                [
                  IssueTriggerDeliveryConfigsSchema,
                  IssueTriggerTransformationConfigsSchema,
                  IssueTriggerBackpressureConfigsSchema,
                ],
                { description: 'Configuration object for the specific issue type selected' },
              ),
            ),
            channels: IssueTriggerChannelsSchema,
            name: Type.String({
              maxLength: 255,
              description: 'Required unique name to use as reference when using the API',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue-triggers',
    describeRoute({
      operationId: 'createIssueTrigger',
      summary: 'Create an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            type: IssueTypeSchema,
            configs: Type.Optional(
              Type.Union(
                [
                  IssueTriggerDeliveryConfigsSchema,
                  IssueTriggerTransformationConfigsSchema,
                  IssueTriggerBackpressureConfigsSchema,
                ],
                { description: 'Configuration object for the specific issue type selected' },
              ),
            ),
            channels: IssueTriggerChannelsSchema,
            name: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'Optional unique name to use as reference when using the API',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-triggers/:id',
    describeRoute({
      operationId: 'getIssueTrigger',
      summary: 'Get a single issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Issue trigger ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id',
    describeRoute({
      operationId: 'updateIssueTrigger',
      summary: 'Update an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Issue trigger ID' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            configs: Type.Optional(
              Type.Union(
                [
                  IssueTriggerDeliveryConfigsSchema,
                  IssueTriggerTransformationConfigsSchema,
                  IssueTriggerBackpressureConfigsSchema,
                ],
                { description: 'Configuration object for the specific issue type selected' },
              ),
            ),
            channels: Type.Optional(IssueTriggerChannelsSchema),
            disabled_at: Type.Optional(
              Type.Union([
                Type.String({
                  format: 'date-time',
                  description: 'Date when the issue trigger was disabled',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.Union([
                Type.String({
                  maxLength: 255,
                  description: 'Optional unique name to use as reference when using the API',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue-triggers/:id',
    describeRoute({
      operationId: 'deleteIssueTrigger',
      summary: 'Delete an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: "An object with deleted issue trigger's id",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeletedIssueTriggerResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Issue trigger ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id/disable',
    describeRoute({
      operationId: 'disableIssueTrigger',
      summary: 'Disable an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Issue trigger ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id/enable',
    describeRoute({
      operationId: 'enableIssueTrigger',
      summary: 'Enable an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Issue trigger ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
