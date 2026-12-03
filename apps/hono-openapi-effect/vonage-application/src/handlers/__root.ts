import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiKeySchema,
  ApiSecretSchema,
  ApplicationCreatedSchema,
  ApplicationsSchema,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      description:
        'You use a `GET` request to retrieve details of all applications associated with your account.',
      operationId: 'retrieveApplications',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApplicationsSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve all Applications',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String,
          api_secret: Schema.String,
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          page_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      description: 'You use a `POST` request to create a new application.',
      operationId: 'createApplication',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationCreatedSchema)),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create Application',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          answer_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
              jsonSchemaExamples: ['GET'],
            }),
          ),
          answer_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
              jsonSchemaExamples: ['https://example.com/webhooks/answer'],
            }),
          ),
          api_key: ApiKeySchema,
          api_secret: ApiSecretSchema,
          event_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
              jsonSchemaExamples: ['POST'],
            }),
          ),
          event_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
              jsonSchemaExamples: ['https://example.com/webhooks/event'],
            }),
          ),
          inbound_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
              jsonSchemaExamples: ['POST'],
            }),
          ),
          inbound_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
              jsonSchemaExamples: ['https://example.com/webhooks/inbound'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of your application.',
            jsonSchemaExamples: ['My Application'],
          }),
          status_method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
              jsonSchemaExamples: ['POST'],
            }),
          ),
          status_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
              jsonSchemaExamples: ['https://example.com/webhooks/status'],
            }),
          ),
          type: Schema.Literals(['voice', 'messages']).annotate({
            description:
              'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
            jsonSchemaExamples: ['voice'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
