import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/json': { schema: resolver(toStandardSchemaV1(MonitorListResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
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
            'application/json': { schema: resolver(toStandardSchemaV1(MonitorResponseSchema)) },
          },
        },
        '400': { description: 'Invalid monitor request' },
      },
    }),
    validator('json', toStandardSchemaV1(MonitorCreateRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MonitorResponseSchema)) },
          },
        },
        '404': { description: 'Monitor not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ monitorId: Type.String({ format: 'uuid' }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessResponseSchema)) },
          },
        },
        '404': { description: 'Monitor not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ monitorId: Type.String({ format: 'uuid' }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MonitorResponseSchema)) },
          },
        },
        '404': { description: 'Monitor not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ monitorId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(MonitorUpdateRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MonitorRunResponseSchema)) },
          },
        },
        '409': { description: 'A monitor check is already running' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ monitorId: Type.String({ format: 'uuid' }) })),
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
              schema: resolver(toStandardSchemaV1(MonitorCheckListResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ monitorId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('running'),
              Type.Literal('completed'),
              Type.Literal('failed'),
              Type.Literal('partial'),
              Type.Literal('skipped_overlap'),
              Type.Literal('skipped_no_credits'),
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
              schema: resolver(toStandardSchemaV1(MonitorCheckDetailResponseSchema)),
            },
          },
        },
        '404': { description: 'Monitor check not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          monitorId: Type.String({ format: 'uuid' }),
          checkId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          skip: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('same'),
              Type.Literal('new'),
              Type.Literal('changed'),
              Type.Literal('removed'),
              Type.Literal('error'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
