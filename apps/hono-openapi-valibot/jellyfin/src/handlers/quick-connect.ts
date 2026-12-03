import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProblemDetailsSchema, QuickConnectResultSchema } from '../components'

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Authorize',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Authorizes a pending quick connect request.',
      operationId: 'AuthorizeQuickConnect',
      responses: {
        '200': {
          description: 'Quick connect result authorized successfully.',
          content: {
            'application/json': { schema: resolver(v.boolean()) },
            'application/json; profile="CamelCase"': { schema: resolver(v.boolean()) },
            'application/json; profile="PascalCase"': { schema: resolver(v.boolean()) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Unknown user id.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      v.object({
        code: v.string(),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Attempts to retrieve authentication information.',
      operationId: 'GetQuickConnectState',
      responses: {
        '200': {
          description: 'Quick connect result returned.',
          content: {
            'application/json': { schema: resolver(QuickConnectResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(QuickConnectResultSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(QuickConnectResultSchema),
            },
          },
        },
        '404': {
          description: 'Unknown quick connect secret.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator('query', v.object({ secret: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Enabled',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Gets the current quick connect state.',
      operationId: 'GetQuickConnectEnabled',
      responses: {
        '200': {
          description: 'Quick connect state returned.',
          content: {
            'application/json': { schema: resolver(v.boolean()) },
            'application/json; profile="CamelCase"': { schema: resolver(v.boolean()) },
            'application/json; profile="PascalCase"': { schema: resolver(v.boolean()) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Initiate',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Initiate a new quick connect request.',
      operationId: 'InitiateQuickConnect',
      responses: {
        '200': {
          description: 'Quick connect request successfully created.',
          content: {
            'application/json': { schema: resolver(QuickConnectResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(QuickConnectResultSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(QuickConnectResultSchema),
            },
          },
        },
        '401': {
          description: 'Quick connect is not active on this server.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
