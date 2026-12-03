import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConfigurationPageInfoSchema, ProblemDetailsSchema } from '../components'

export const webHandler = new Hono()
  .get(
    '/web/ConfigurationPage',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Gets a dashboard configuration page.',
      operationId: 'GetDashboardConfigurationPage',
      responses: {
        '200': {
          description: 'ConfigurationPage returned.',
          content: {
            'text/html': { schema: resolver(z.file()) },
            'application/x-javascript': { schema: resolver(z.file()) },
          },
        },
        '404': {
          description: 'Plugin configuration page not found.',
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
    validator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web/ConfigurationPages',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Gets the configuration pages.',
      operationId: 'GetConfigurationPages',
      responses: {
        '200': {
          description: 'ConfigurationPages returned.',
          content: {
            'application/json': { schema: resolver(z.array(ConfigurationPageInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(ConfigurationPageInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ConfigurationPageInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Server still loading.',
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
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('query', z.object({ enableInMainMenu: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
