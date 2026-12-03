import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/x-javascript': { schema: resolver(z.file()) },
            'text/html': { schema: resolver(z.file()) },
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
      z.object({
        name: z.string().nullable().meta({ description: 'The name of the page.' }).exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(ConfigurationPageInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(ConfigurationPageInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ConfigurationPageInfoSchema)),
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
      z.object({
        enableInMainMenu: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to enable in the main menu.' }),
          )
          .exactOptional(),
        pageType: ConfigurationPageTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
