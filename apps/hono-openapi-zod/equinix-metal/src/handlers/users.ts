import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, UserSchema, UserCreateInputSchema, UserListSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description:
        'Returns a list of users that the are accessible to the current user (all users in the current user’s projects, essentially).',
      operationId: 'findUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
      },
      summary: 'Retrieve all users',
      tags: ['Users'],
    }),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description: 'Creates a user.',
      operationId: 'createUser',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': {
              example: { errors: ['Email address username@example.com has already been taken'] },
              schema: resolver(ErrorSchema),
            },
          },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create a user',
      tags: ['Users'],
    }),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', UserCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      description: 'Returns a single user if the user has access',
      operationId: 'findUserById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve a user',
      tags: ['Users'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/customdata',
    describeRoute({
      description: 'Provides the custom metadata stored for this user in json format',
      operationId: 'findUserCustomdata',
      responses: {
        '200': { description: 'ok' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve the custom metadata of a user',
      tags: ['Users'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
