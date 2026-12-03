import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiKeySchema, ApiSecretSchema, ApplicationSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const appIdHandler = new Hono()
  .get(
    '/:app_id',
    describeRoute({
      description: 'You use a `GET` request to retrieve details about a single application.',
      operationId: 'retrieveApplication',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Application',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ app_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ api_key: Type.String(), api_secret: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Update Application',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ app_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          answer_method: Type.Optional(
            Type.String({
              description:
                'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
              examples: ['GET'],
              default: 'GET',
            }),
          ),
          answer_url: Type.Optional(
            Type.String({
              description:
                'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
              examples: ['https://example.com/webhooks/answer'],
            }),
          ),
          api_key: ApiKeySchema,
          api_secret: ApiSecretSchema,
          event_method: Type.Optional(
            Type.String({
              description:
                'The HTTP method used to send event information to `event_url`. The default value is POST.',
              examples: ['POST'],
              default: 'POST',
            }),
          ),
          event_url: Type.Optional(
            Type.String({
              description:
                'Nexmo sends event information asynchronously to this URL when status changes.',
              examples: ['https://example.com/webhooks/event'],
            }),
          ),
          name: Type.String({
            description: 'The name of your application.',
            examples: ['UpdatedApplication'],
          }),
          type: Type.Union([Type.Literal('voice'), Type.Literal('messages')], {
            description:
              "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
            examples: ['voice'],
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
    validator('param', toStandardSchemaV1(Type.Object({ app_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
