import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const administrationHandler = new Hono()
  .get(
    '/administration/entity',
    describeRoute({
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(EntityResponseSchema)) },
            'text/json': { schema: resolver(z.array(EntityResponseSchema)) },
            'text/plain': { schema: resolver(z.array(EntityResponseSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all organizations',
      tags: ['Administration'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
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
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator('json', ToggleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/entity',
    describeRoute({
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.uuid()) },
            'text/json': { schema: resolver(z.uuid()) },
            'text/plain': { schema: resolver(z.uuid()) },
          },
          description: 'Success',
        },
      },
      summary: 'Create organization',
      tags: ['Administration'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator('json', NewEntityRequestSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/file-to-json',
    describeRoute({
      description: 'Transform data file to JSON format',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(JsonForecastResponseSchema) },
            'text/json': { schema: resolver(JsonForecastResponseSchema) },
            'text/plain': { schema: resolver(JsonForecastResponseSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Transform data file to JSON format',
      tags: ['Administration'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        File: z.file(),
        Periodicity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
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
            'application/json': { schema: resolver(z.array(MethodDtoSchema)) },
            'text/json': { schema: resolver(z.array(MethodDtoSchema)) },
            'text/plain': { schema: resolver(z.array(MethodDtoSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get all common Models',
      tags: ['Administration'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/model',
    describeRoute({
      description: 'Register new forecasting model for all organziations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MethodDtoSchema) },
            'text/json': { schema: resolver(MethodDtoSchema) },
            'text/plain': { schema: resolver(MethodDtoSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Register new forecasting model',
      tags: ['Administration'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator('json', NewModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administration/model/:entityId',
    describeRoute({
      description: 'Returns models registered for Organization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(MethodDtoSchema)) },
            'text/json': { schema: resolver(z.array(MethodDtoSchema)) },
            'text/plain': { schema: resolver(z.array(MethodDtoSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get Models for Organization',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        entityId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/model/:entityId',
    describeRoute({
      description: 'Register new forecasting model for single organziation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MethodDtoSchema) },
            'text/json': { schema: resolver(MethodDtoSchema) },
            'text/plain': { schema: resolver(MethodDtoSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Register new forecasting model',
      tags: ['Administration'],
    }),
    validator(
      'param',
      z.object({
        entityId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator('json', NewModelRequestSchema),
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
    validator('header', z.object({ token: z.string().exactOptional() })),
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
      z.object({
        entityId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/token',
    describeRoute({
      description: 'This is an iCUE only endpoint.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.uuid()) },
            'text/json': { schema: resolver(z.uuid()) },
            'text/plain': { schema: resolver(z.uuid()) },
          },
          description: 'Success',
        },
      },
      summary: 'Issue a token',
      tags: ['Administration'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator('json', NewTokenRequestSchema),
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
    validator('header', z.object({ token: z.string().exactOptional() })),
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
            'application/json': { schema: resolver(z.uuid()) },
            'text/json': { schema: resolver(z.uuid()) },
            'text/plain': { schema: resolver(z.uuid()) },
          },
          description: 'Success',
        },
      },
      summary: 'Create user',
      tags: ['Administration'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator('json', NewUserRequestSchema),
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
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator('json', ToggleUserRequestSchema),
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
      z.object({
        entityId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('header', z.object({ token: z.string().exactOptional() })),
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
      z.object({
        entityId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
