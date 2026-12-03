import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'text/html': { schema: resolver(v.file()) },
            'application/x-javascript': { schema: resolver(v.file()) },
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
    validator('query', v.partial(v.object({ name: v.string() }))),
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
            'application/json': { schema: resolver(v.array(ConfigurationPageInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(ConfigurationPageInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(ConfigurationPageInfoSchema)),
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
    validator(
      'query',
      v.partial(
        v.object({
          enableInMainMenu: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
