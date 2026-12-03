import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConfigurationPageInfoSchema,
  ConfigurationPageTypeSchema,
  ProblemDetailsSchema,
} from '../components'

export const webHandler = new Hono()
  .get(
    '/web/ConfigurationPage',
    describeRoute({
      operationId: 'GetDashboardConfigurationPage',
      responses: {
        '200': {
          content: {
            'application/x-javascript': { schema: resolver(type('File')) },
            'text/html': { schema: resolver(type('File')) },
          },
          description: 'ConfigurationPage returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Plugin configuration page not found.',
        },
      },
      summary: 'Gets a dashboard configuration page.',
      tags: ['Dashboard'],
    }),
    validator('query', type({ 'name?': type('string | null').describe('The name of the page.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web/ConfigurationPages',
    describeRoute({
      operationId: 'GetConfigurationPages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(ConfigurationPageInfoSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(ConfigurationPageInfoSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(ConfigurationPageInfoSchema).array()),
            },
          },
          description: 'ConfigurationPages returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Server still loading.',
        },
      },
      summary: 'Gets the configuration pages.',
      tags: ['Dashboard'],
    }),
    validator(
      'query',
      type({
        'enableInMainMenu?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to enable in the main menu.'),
        ),
        'pageType?': ConfigurationPageTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
