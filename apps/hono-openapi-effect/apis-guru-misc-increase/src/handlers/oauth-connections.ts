import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, OauthConnectionSchema, OauthConnectionListSchema } from '../components'

export const oauthConnectionsHandler = new Hono()
  .get(
    '/oauth_connections',
    describeRoute({
      operationId: 'list_oauth_connections',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OauthConnectionListSchema)),
            },
          },
          description: 'OAuth Connection List',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'List OAuth Connections',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_connections/:oauth_connection_id',
    describeRoute({
      operationId: 'retrieve_an_oauth_connection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OauthConnectionSchema)),
            },
          },
          description: 'OAuth Connection',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Retrieve an OAuth Connection',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_connection_id: Schema.String.annotate({
            description: 'The identifier of the OAuth Connection.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
