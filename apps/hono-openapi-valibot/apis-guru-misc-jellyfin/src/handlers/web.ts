import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/x-javascript': { schema: resolver(v.file()) },
            'text/html': { schema: resolver(v.file()) },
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
    validator(
      'query',
      v.partial(
        v.object({ name: v.pipe(v.nullable(v.string()), v.description('The name of the page.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web/ConfigurationPages',
    describeRoute({
      operationId: 'GetConfigurationPages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(ConfigurationPageInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(ConfigurationPageInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(ConfigurationPageInfoSchema)),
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
      v.partial(
        v.object({
          enableInMainMenu: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Whether to enable in the main menu.'),
          ),
          pageType: ConfigurationPageTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
