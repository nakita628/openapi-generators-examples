import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EntityResponseSchema,
  JsonForecastResponseSchema,
  MethodDtoSchema,
  NewEntityRequestSchema,
  NewModelRequestSchema,
  NewTokenRequestSchema,
  NewUserRequestSchema,
  ToggleRequestSchema,
  ToggleUserRequestSchema,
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

export const administrationHandler = new Hono()
  .get(
    '/administration/entity',
    describeRoute({
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EntityResponseSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(EntityResponseSchema))) },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(EntityResponseSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all organizations',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/administration/entity',
    describeRoute({
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      responses: { '200': { description: 'Success' } },
      summary: 'Pause organization',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(ToggleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/entity',
    describeRoute({
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
          description: 'Success',
        },
      },
      summary: 'Create organization',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(NewEntityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/administration/entity/:id',
    describeRoute({
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      responses: { '200': { description: 'Success' } },
      summary: 'Delete organization',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/file-to-json',
    describeRoute({
      description: 'Transform data file to JSON format',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JsonForecastResponseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(JsonForecastResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(JsonForecastResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Transform data file to JSON format',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          File: Type.String(),
          Periodicity: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administration/model',
    describeRoute({
      description: 'Returns models that are common for all Organizations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MethodDtoSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(MethodDtoSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(MethodDtoSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all common Models',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/model',
    describeRoute({
      description: 'Register new forecasting model for all organziations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MethodDtoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MethodDtoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MethodDtoSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Register new forecasting model',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(NewModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administration/model/:entityId',
    describeRoute({
      description: 'Returns models registered for Organization',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MethodDtoSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(MethodDtoSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(MethodDtoSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Get Models for Organization',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          entityId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/model/:entityId',
    describeRoute({
      description: 'Register new forecasting model for single organziation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MethodDtoSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(MethodDtoSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(MethodDtoSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Register new forecasting model',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          entityId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(NewModelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/planning-level/lock',
    describeRoute({
      description: 'Lock planning level against modification. This is an Enterprise feature.',
      responses: { '200': { description: 'Success' } },
      summary: 'Lock planning level',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/administration/planning-level/:entityId/:id',
    describeRoute({
      description: 'Delete planning level. This is an Enterprise feature.',
      responses: { '200': { description: 'Success' } },
      summary: 'Delete planning level',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          entityId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/token',
    describeRoute({
      description: 'This is an iCUE only endpoint.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
          description: 'Success',
        },
      },
      summary: 'Issue a token',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(NewTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/administration/user',
    describeRoute({
      description: 'Update user',
      responses: { '200': { description: 'Success' } },
      summary: 'Update user',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/user',
    describeRoute({
      description:
        'Create new user for entity/organization. This can be done by entity administrator.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
          description: 'Success',
        },
      },
      summary: 'Create user',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(NewUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/administration/user/lock',
    describeRoute({
      description: "After lock user won't be able to use iCUE API endpoints.",
      responses: { '200': { description: 'Success' } },
      summary: 'Lock user',
      tags: ['Administration'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(ToggleUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administration/user/:entityId',
    describeRoute({
      description: 'Get all users',
      responses: { '200': { description: 'Success' } },
      summary: 'Get all users',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          entityId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/administration/user/:entityId/:id',
    describeRoute({
      description: 'Delete user',
      responses: { '200': { description: 'Success' } },
      summary: 'Delete user',
      tags: ['Administration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          entityId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
