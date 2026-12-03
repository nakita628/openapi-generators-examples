import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SuccessResponseSchema,
  MonitorCreateRequestSchema,
  MonitorUpdateRequestSchema,
  MonitorResponseSchema,
  MonitorListResponseSchema,
  MonitorRunResponseSchema,
  MonitorCheckListResponseSchema,
  MonitorCheckDetailResponseSchema,
} from '../components'

export const monitorHandler = new Hono()
  .get(
    '/monitor',
    describeRoute({
      summary: 'List monitors',
      operationId: 'listMonitors',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'List of monitors',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorListResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitor',
    describeRoute({
      summary: 'Create a monitor',
      operationId: 'createMonitor',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid monitor request' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MonitorCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitor/:monitorId',
    describeRoute({
      summary: 'Get a monitor',
      operationId: 'getMonitor',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorResponseSchema)),
            },
          },
        },
        '404': { description: 'Monitor not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitor/:monitorId',
    describeRoute({
      summary: 'Delete a monitor',
      operationId: 'deleteMonitor',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor deleted',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
        '404': { description: 'Monitor not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/monitor/:monitorId',
    describeRoute({
      summary: 'Update a monitor',
      operationId: 'updateMonitor',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorResponseSchema)),
            },
          },
        },
        '404': { description: 'Monitor not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(MonitorUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitor/:monitorId/run',
    describeRoute({
      summary: 'Run a monitor',
      operationId: 'runMonitor',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor check queued',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorRunResponseSchema)),
            },
          },
        },
        '409': { description: 'A monitor check is already running' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitor/:monitorId/checks',
    describeRoute({
      summary: 'List monitor checks',
      operationId: 'listMonitorChecks',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor checks',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorCheckListResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          status: Schema.optionalKey(
            Schema.Literals([
              'queued',
              'running',
              'completed',
              'failed',
              'partial',
              'skipped_overlap',
              'skipped_no_credits',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitor/:monitorId/checks/:checkId',
    describeRoute({
      summary: 'Get a monitor check',
      operationId: 'getMonitorCheck',
      tags: ['Monitoring'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Monitor check details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MonitorCheckDetailResponseSchema)),
            },
          },
        },
        '404': { description: 'Monitor check not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitorId: Schema.String.check(Schema.isUUID()),
          checkId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          status: Schema.optionalKey(
            Schema.Literals(['same', 'new', 'changed', 'removed', 'error']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
