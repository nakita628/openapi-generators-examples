import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(IssueTriggerPaginatedResultSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Filter by issue trigger name' }),
          ),
          type: Schema.optionalKey(
            Schema.Union([
              IssueTypeSchema,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(IssueTypeSchema)),
              ),
            ]),
          ),
          disabled_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  gt: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  gte: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  le: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  lte: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  any: Schema.optionalKey(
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
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['gt', 'gte', 'le', 'lte', 'any'].includes(key),
                  ),
                ),
              ),
            ]).annotate({ description: 'Date when the issue trigger was disabled' }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['created_at', 'type']),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.Literals(['created_at', 'type'])).check(
                    Schema.isBetweenLength(2, 2),
                  ),
                ),
              ),
            ]).annotate({ description: 'Sort key(s)' }),
          ),
          dir: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['asc', 'desc']),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.Literals(['asc', 'desc'])).check(
                    Schema.isBetweenLength(2, 2),
                  ),
                ),
              ),
            ]).annotate({ description: 'Sort direction(s)' }),
          ),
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(255),
              )
              .annotate({ description: 'Result set size' }),
          ),
          next: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            type: IssueTypeSchema,
            configs: Schema.optionalKey(
              Schema.Union([
                IssueTriggerDeliveryConfigsSchema,
                IssueTriggerTransformationConfigsSchema,
                IssueTriggerBackpressureConfigsSchema,
              ]).annotate({
                description: 'Configuration object for the specific issue type selected',
              }),
            ),
            channels: IssueTriggerChannelsSchema,
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Required unique name to use as reference when using the API',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['type', 'configs', 'channels', 'name'].includes(key),
            ),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            type: IssueTypeSchema,
            configs: Schema.optionalKey(
              Schema.Union([
                IssueTriggerDeliveryConfigsSchema,
                IssueTriggerTransformationConfigsSchema,
                IssueTriggerBackpressureConfigsSchema,
              ]).annotate({
                description: 'Configuration object for the specific issue type selected',
              }),
            ),
            channels: IssueTriggerChannelsSchema,
            name: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({
                description: 'Optional unique name to use as reference when using the API',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['type', 'configs', 'channels', 'name'].includes(key),
            ),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue trigger ID' }) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue trigger ID' }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            configs: Schema.optionalKey(
              Schema.Union([
                IssueTriggerDeliveryConfigsSchema,
                IssueTriggerTransformationConfigsSchema,
                IssueTriggerBackpressureConfigsSchema,
              ]).annotate({
                description: 'Configuration object for the specific issue type selected',
              }),
            ),
            channels: Schema.optionalKey(IssueTriggerChannelsSchema),
            disabled_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'Date when the issue trigger was disabled' }),
            ),
            name: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ).annotate({
                description: 'Optional unique name to use as reference when using the API',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['configs', 'channels', 'disabled_at', 'name'].includes(key),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(DeletedIssueTriggerResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue trigger ID' }) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue trigger ID' }) }),
      ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(IssueTriggerSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Issue trigger ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
