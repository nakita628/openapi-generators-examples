import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorResponseSchema,
  VerificationConfigSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  SourceSchema,
  SourcePaginatedResultSchema,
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

export const sourcesHandler = new Hono()
  .get(
    '/sources',
    describeRoute({
      operationId: 'getSources',
      summary: 'Get sources',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'List of sources',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SourcePaginatedResultSchema)),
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
          id: Type.Optional(
            Type.Union(
              [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
              { description: 'Filter by source IDs' },
            ),
          ),
          name: Type.Optional(
            Type.Union(
              [
                Type.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }),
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
                Type.Array(Type.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 })),
              ],
              { description: 'The source name' },
            ),
          ),
          disabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
              { description: 'Date the source was disabled' },
            ),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('created_at'),
                Type.Array(Type.Literal('created_at'), { minItems: 2, maxItems: 2 }),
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
    '/sources',
    describeRoute({
      operationId: 'upsertSource',
      summary: 'Update or create a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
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
            name: Type.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'A unique name for the source',
            }),
            description: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 500, description: 'Description for the source' }),
                Type.Null(),
              ]),
            ),
            allowed_http_methods: Type.Optional(SourceAllowedHTTPMethodSchema),
            custom_response: Type.Optional(SourceCustomResponseSchema),
            verification: Type.Optional(VerificationConfigSchema),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources',
    describeRoute({
      operationId: 'createSource',
      summary: 'Create a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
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
            name: Type.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'A unique name for the source',
            }),
            description: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 500, description: 'Description for the source' }),
                Type.Null(),
              ]),
            ),
            allowed_http_methods: Type.Optional(SourceAllowedHTTPMethodSchema),
            custom_response: Type.Optional(SourceCustomResponseSchema),
            verification: Type.Optional(VerificationConfigSchema),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:id',
    describeRoute({
      operationId: 'getSource',
      summary: 'Get a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '410': {
          description: 'Gone',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Source ID' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ include: Type.Optional(Type.Literal('verification.configs')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/:id',
    describeRoute({
      operationId: 'updateSource',
      summary: 'Update a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Source ID' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                pattern: '^[A-z0-9-_]+$',
                maxLength: 155,
                description: 'A unique name for the source',
              }),
            ),
            description: Type.Optional(
              Type.Union([
                Type.String({ maxLength: 500, description: 'Description for the source' }),
                Type.Null(),
              ]),
            ),
            allowed_http_methods: Type.Optional(SourceAllowedHTTPMethodSchema),
            custom_response: Type.Optional(SourceCustomResponseSchema),
            verification: Type.Optional(VerificationConfigSchema),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/:id',
    describeRoute({
      operationId: 'deleteSource',
      summary: 'Delete a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { id: Type.String({ description: 'ID of the source' }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/:id/disable',
    describeRoute({
      operationId: 'disableSource',
      summary: 'Disable a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Source ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/:id/archive',
    describeRoute({
      operationId: 'disableSource_archive',
      summary: 'Disable a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Source ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/:id/enable',
    describeRoute({
      operationId: 'enableSource',
      summary: 'Enable a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Source ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sources/:id/unarchive',
    describeRoute({
      operationId: 'enableSource_unarchive',
      summary: 'Enable a source',
      description: '',
      tags: ['Sources'],
      responses: {
        '200': {
          description: 'A single source',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourceSchema)) } },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Source ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
