import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AppConfigSchema, ServiceErrorSchema } from '../components'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    description:
      "Get the global configuration for an application. Should be called during app statup.\n\nThis includes things like device and playback rules, classifications,\nsitemap and subscriptions.\n\nYou have the option to select specific configuration objects using the 'include'\nparameter, or if unspecified, getting all configuration.\n",
    operationId: 'getAppConfig',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AppConfigSchema)) },
        },
        description: 'The list of available pages',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad request.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Not found.',
      },
      '415': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal server error.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Service error.',
      },
    },
    tags: ['app'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        include: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'classification',
                  'playback',
                  'sitemap',
                  'navigation',
                  'subscription',
                  'general',
                  'display',
                  'i18n',
                  'linear',
                ]),
              ),
            ),
          ),
        ),
        system: Schema.optionalKey(Schema.String),
        device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
        sub: Schema.optionalKey(Schema.String),
        segments: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        ff: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
            ),
          ),
        ),
        lang: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
