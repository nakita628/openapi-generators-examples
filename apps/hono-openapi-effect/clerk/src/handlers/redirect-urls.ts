import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  DeletedObjectResponse,
  RedirectURLListResponse,
  RedirectURLResponse,
} from '../components'

export const redirectUrlsHandler = new Hono()
  .get(
    '/redirect_urls',
    describeRoute({
      summary: 'List all redirect URLs',
      description: 'Lists all whitelisted redirect_urls for the instance',
      operationId: 'ListRedirectURLs',
      tags: ['Redirect URLs'],
      responses: { '200': RedirectURLListResponse },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginated: Schema.optionalKey(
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redirect_urls',
    describeRoute({
      summary: 'Create a redirect URL',
      description: 'Create a redirect URL',
      operationId: 'CreateRedirectURL',
      tags: ['Redirect URLs'],
      responses: {
        '200': RedirectURLResponse,
        '400': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            description:
              'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/redirect_urls/:id',
    describeRoute({
      summary: 'Retrieve a redirect URL',
      description: 'Retrieve the details of the redirect URL with the given ID',
      operationId: 'GetRedirectURL',
      tags: ['Redirect URLs'],
      responses: { '200': RedirectURLResponse, '404': ResourceNotFoundResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/redirect_urls/:id',
    describeRoute({
      summary: 'Delete a redirect URL',
      description: 'Remove the selected redirect URL from the whitelist of the instance',
      operationId: 'DeleteRedirectURL',
      tags: ['Redirect URLs'],
      responses: { '200': DeletedObjectResponse, '404': ResourceNotFoundResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
