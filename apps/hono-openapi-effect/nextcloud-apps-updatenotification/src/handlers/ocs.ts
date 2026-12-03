import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AppSchema, OCSMetaSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/updatenotification/api/:apiVersion/applist/:newVersion',
    describeRoute({
      operationId: 'api-get-app-list',
      summary: 'List available updates for apps',
      description: 'This endpoint requires admin access',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Apps returned',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({
                      meta: OCSMetaSchema,
                      data: Schema.Struct({
                        missing: Schema.Array(AppSchema),
                        available: Schema.Array(AppSchema),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'New versions not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({
                      meta: OCSMetaSchema,
                      data: Schema.Struct({
                        appstore_disabled: Schema.Boolean,
                        already_on_latest: Schema.optionalKey(Schema.Boolean),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('v1')),
          ),
          newVersion: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/updatenotification/api/:apiVersion/changelog/:appId',
    describeRoute({
      operationId: 'api-get-app-changelog-entry',
      summary: 'Get changelog entry for an app',
      description: 'This endpoint requires admin access',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Changelog entry returned',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({
                      meta: OCSMetaSchema,
                      data: Schema.Struct({
                        appName: Schema.String,
                        content: Schema.String,
                        version: Schema.String,
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'The `version` parameter is not a valid version format',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Struct({}) }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'No changelog found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Struct({}) }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('v1')),
          ),
          appId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefaultType(Effect.succeed(null)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ocs-apirequest': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
