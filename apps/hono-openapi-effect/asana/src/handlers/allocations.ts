import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AllocationResponseSchema,
  AllocationRequestSchema,
  EmptyResponseSchema,
  NextPageSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const allocationsHandler = new Hono()
  .get(
    '/allocations/:allocation_gid',
    describeRoute({
      summary: 'Get an allocation',
      description: 'Returns the complete allocation record for a single allocation.',
      tags: ['Allocations'],
      operationId: 'getAllocation',
      responses: {
        '200': {
          description: 'Successfully retrieved the record for a single allocation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(AllocationResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ allocation_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                Schema.Array(
                  Schema.Literals([
                    'assignee',
                    'assignee.name',
                    'created_by',
                    'created_by.name',
                    'effort',
                    'effort.type',
                    'effort.value',
                    'end_date',
                    'parent',
                    'parent.name',
                    'parent.resource_subtype',
                    'resource_subtype',
                    'start_date',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/allocations/:allocation_gid',
    describeRoute({
      summary: 'Update an allocation',
      description:
        'An existing allocation can be updated by making a PUT request on the URL for\nthat allocation. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated allocation record.',
      tags: ['Allocations'],
      operationId: 'updateAllocation',
      responses: {
        '200': {
          description: 'Successfully updated the allocation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(AllocationResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ allocation_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                Schema.Array(
                  Schema.Literals([
                    'assignee',
                    'assignee.name',
                    'created_by',
                    'created_by.name',
                    'effort',
                    'effort.type',
                    'effort.value',
                    'end_date',
                    'parent',
                    'parent.name',
                    'parent.resource_subtype',
                    'resource_subtype',
                    'start_date',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(AllocationRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/allocations/:allocation_gid',
    describeRoute({
      summary: 'Delete an allocation',
      description:
        'A specific, existing allocation can be deleted by making a DELETE request on the URL for that allocation.\n\nReturns an empty data record.',
      tags: ['Allocations'],
      operationId: 'deleteAllocation',
      responses: {
        '200': {
          description: 'Successfully deleted the specified allocation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ allocation_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/allocations',
    describeRoute({
      summary: 'Get multiple allocations',
      description:
        'Returns a list of allocations filtered to a specific project, user or placeholder.',
      tags: ['Allocations'],
      operationId: 'getAllocations',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested allocations.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(AllocationResponseSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          parent: Schema.optionalKey(Schema.String),
          assignee: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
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
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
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
                Schema.Array(
                  Schema.Literals([
                    'assignee',
                    'assignee.name',
                    'created_by',
                    'created_by.name',
                    'effort',
                    'effort.type',
                    'effort.value',
                    'end_date',
                    'offset',
                    'parent',
                    'parent.name',
                    'parent.resource_subtype',
                    'path',
                    'resource_subtype',
                    'start_date',
                    'uri',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/allocations',
    describeRoute({
      summary: 'Create an allocation',
      description:
        'Creates a new allocation.\n\nReturns the full record of the newly created allocation.',
      tags: ['Allocations'],
      operationId: 'createAllocation',
      responses: {
        '201': {
          description: 'Successfully created a new allocation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(AllocationResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                Schema.Array(
                  Schema.Literals([
                    'assignee',
                    'assignee.name',
                    'created_by',
                    'created_by.name',
                    'effort',
                    'effort.type',
                    'effort.value',
                    'end_date',
                    'parent',
                    'parent.name',
                    'parent.resource_subtype',
                    'resource_subtype',
                    'start_date',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            (() => {
              const M0 = AllocationRequestSchema
              const M1 = Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  ['assignee', 'end_date', 'parent', 'start_date'].every((key) => key in input),
                ),
              )
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
