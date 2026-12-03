import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiKeySchema,
  ApiSecretSchema,
  ApplicationCreatedSchema,
  ApplicationsSchema,
} from '../components'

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
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationsSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve all Applications',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String(),
          api_secret: Type.String(),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_index: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationCreatedSchema)) },
          },
          description: 'Created',
        },
      },
      summary: 'Create Application',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          answer_method: Type.Optional(
            Type.String({
              description:
                'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
              examples: ['GET'],
            }),
          ),
          answer_url: Type.Optional(
            Type.String({
              description:
                'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
              examples: ['https://example.com/webhooks/answer'],
            }),
          ),
          api_key: ApiKeySchema,
          api_secret: ApiSecretSchema,
          event_method: Type.Optional(
            Type.String({
              description:
                'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
              examples: ['POST'],
            }),
          ),
          event_url: Type.Optional(
            Type.String({
              description:
                'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
              examples: ['https://example.com/webhooks/event'],
            }),
          ),
          inbound_method: Type.Optional(
            Type.String({
              description:
                'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
              examples: ['POST'],
            }),
          ),
          inbound_url: Type.Optional(
            Type.String({
              description:
                'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
              examples: ['https://example.com/webhooks/inbound'],
            }),
          ),
          name: Type.String({
            description: 'The name of your application.',
            examples: ['My Application'],
          }),
          status_method: Type.Optional(
            Type.String({
              description:
                'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
              examples: ['POST'],
            }),
          ),
          status_url: Type.Optional(
            Type.String({
              description:
                'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
              examples: ['https://example.com/webhooks/status'],
            }),
          ),
          type: Type.Union([Type.Literal('voice'), Type.Literal('messages')], {
            description:
              'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
            examples: ['voice'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
