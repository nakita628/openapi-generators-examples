import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/x-javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'ConfigurationPage returned.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Plugin configuration page not found.',
        },
      },
      summary: 'Gets a dashboard configuration page.',
      tags: ['Dashboard'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of the page.' }),
          ),
        }),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ConfigurationPageInfoSchema)),
              ),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ConfigurationPageInfoSchema)),
              ),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ConfigurationPageInfoSchema)),
              ),
            },
          },
          description: 'ConfigurationPages returned.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Server still loading.',
        },
      },
      summary: 'Gets the configuration pages.',
      tags: ['Dashboard'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enableInMainMenu: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Whether to enable in the main menu.' }),
          ),
          pageType: Schema.optionalKey(ConfigurationPageTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
