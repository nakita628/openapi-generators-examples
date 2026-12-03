import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ApiKeySchema, ApiSecretSchema, ApplicationSchema } from '../components'

export const appIdHandler = new Hono()
  .get(
    '/:app_id',
    describeRoute({
      description: 'You use a `GET` request to retrieve details about a single application.',
      operationId: 'retrieveApplication',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApplicationSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Application',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, api_secret: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:app_id',
    describeRoute({
      description: 'You use a `PUT` request to update an existing application.',
      operationId: 'updateApplication',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApplicationSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Update Application',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          answer_method: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('GET')),
          ).annotate({
            description:
              'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
            jsonSchemaExamples: ['GET'],
          }),
          answer_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
              jsonSchemaExamples: ['https://example.com/webhooks/answer'],
            }),
          ),
          api_key: ApiKeySchema,
          api_secret: ApiSecretSchema,
          event_method: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('POST')),
          ).annotate({
            description:
              'The HTTP method used to send event information to `event_url`. The default value is POST.',
            jsonSchemaExamples: ['POST'],
          }),
          event_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Nexmo sends event information asynchronously to this URL when status changes.',
              jsonSchemaExamples: ['https://example.com/webhooks/event'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of your application.',
            jsonSchemaExamples: ['UpdatedApplication'],
          }),
          type: Schema.Literals(['voice', 'messages']).annotate({
            description:
              "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
            jsonSchemaExamples: ['voice'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:app_id',
    describeRoute({
      description: 'You use a `DELETE` request to delete a single application.',
      operationId: 'deleteApplication',
      responses: { '204': { description: 'No content' } },
      summary: 'Destroy Application',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ app_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
