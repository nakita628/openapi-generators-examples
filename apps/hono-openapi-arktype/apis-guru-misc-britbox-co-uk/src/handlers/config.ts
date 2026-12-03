import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AppConfigSchema, ServiceErrorSchema } from '../components'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    description:
      "Get the global configuration for an application. Should be called during app statup.\n\nThis includes things like device and playback rules, classifications,\nsitemap and subscriptions.\n\nYou have the option to select specific configuration objects using the 'include'\nparameter, or if unspecified, getting all configuration.\n",
    operationId: 'getAppConfig',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(AppConfigSchema) } },
        description: 'The list of available pages',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Bad request.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Not found.',
      },
      '415': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Internal server error.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Service error.',
      },
    },
    tags: ['app'],
  }),
  validator(
    'query',
    type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'classification' | 'playback' | 'sitemap' | 'navigation' | 'subscription' | 'general' | 'display' | 'i18n' | 'linear'",
        ).array(),
      ),
      'system?': 'string',
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
