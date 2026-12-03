import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CobrandLoginRequestSchema,
  CobrandLoginResponseSchema,
  CobrandNotificationResponseSchema,
  CobrandPublicKeyResponseSchema,
  CreateCobrandNotificationEventRequestSchema,
  UpdateCobrandNotificationEventRequestSchema,
  YodleeErrorSchema,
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

export const cobrandHandler = new Hono()
  .get(
    '/cobrand/config/notifications/events',
    describeRoute({
      deprecated: true,
      description:
        '<b>Refer GET /configs/notifications/events.</b><br>The get events service provides the list of events for which consumers subscribed <br>to receive notifications. <br>',
      operationId: 'getSubscribedEvents',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(CobrandNotificationResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Subscribed Events',
      tags: ['Cobrand'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          eventName: Type.Optional(
            Type.Union([
              Type.Literal('REFRESH'),
              Type.Literal('DATA_UPDATES'),
              Type.Literal('AUTO_REFRESH_UPDATES'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cobrand/config/notifications/events/:eventName',
    describeRoute({
      deprecated: true,
      description:
        '<b>Refer PUT /configs/notifications/events/{eventName}.</b><br>The update events service is used to update the callback URL.<br>If the callback URL is invalid or inaccessible, the subscription will be unsuccessful, and an error will be thrown.<br><b>Note:</b> The content type has to be passed as application/json for the body parameter. <br>',
      operationId: 'updateSubscribedEvent',
      responses: {
        '204': { content: {}, description: 'OK' },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y803 : eventName required<br>Y803 : callbackUrl required<br>Y800 : Invalid value for callbackUrl',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Update Subscription',
      tags: ['Cobrand'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          eventName: Type.Union([
            Type.Literal('REFRESH'),
            Type.Literal('DATA_UPDATES'),
            Type.Literal('AUTO_REFRESH_UPDATES'),
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateCobrandNotificationEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cobrand/config/notifications/events/:eventName',
    describeRoute({
      deprecated: true,
      description:
        '<b>Refer POST /configs/notifications/events/{eventName}.</b><br>The subscribe events service is used to subscribe to an event for receiving notifications.<br>The callback URL, where the notification will be posted should be provided to this service.<br>If the callback URL is invalid or inaccessible, the subscription will be unsuccessful, and an error will be thrown.<br>Customers can subscribe to REFRESH,DATA_UPDATES and AUTO_REFRESH_UPDATES event.<br><br><b>Notes</b>:<br>This service is not available in developer sandbox/test environment and will be made available for testing in your dedicated environment, once the contract is signed.<br>The content type has to be passed as application/json for the body parameter.<br>',
      operationId: 'createSubscriptionEvent',
      responses: {
        '201': { content: {}, description: 'OK' },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y803 : eventName required<br>Y803 : callbackUrl required<br>Y800 : Invalid value for callbackUrl',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Subscribe Event',
      tags: ['Cobrand'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          eventName: Type.Union([
            Type.Literal('REFRESH'),
            Type.Literal('DATA_UPDATES'),
            Type.Literal('AUTO_REFRESH_UPDATES'),
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateCobrandNotificationEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cobrand/config/notifications/events/:eventName',
    describeRoute({
      deprecated: true,
      description:
        '<b>Refer DELETE /configs/notifications/events/{eventName}.</b><br>The delete events service is used to unsubscribe from an events service.<br>',
      operationId: 'deleteSubscribedEvent',
      responses: {
        '204': { content: {}, description: 'OK' },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description: 'Y803 : eventName required',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Delete Subscription',
      tags: ['Cobrand'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          eventName: Type.Union([
            Type.Literal('REFRESH'),
            Type.Literal('DATA_UPDATES'),
            Type.Literal('AUTO_REFRESH_UPDATES'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cobrand/login',
    describeRoute({
      deprecated: false,
      description:
        'The cobrand login service authenticates a cobrand.<br>Cobrand session in the response includes the cobrand session token (cobSession) <br>which is used in subsequent API calls like registering or signing in the user. <br>The idle timeout for a cobrand session is 2 hours and the absolute timeout is 24 hours. This service can be <br>invoked to create a new cobrand session token. <br><b>Note:</b> This endpoint is deprecated for customers using the API Key-based authentication and is applicable only to customers who use the SAML-based authentication.<br>The content type has to be passed as application/json for the body parameter. <br>',
      operationId: 'cobrandLogin',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(CobrandLoginResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description: 'Y800 : Invalid value for cobrandParam',
        },
        '401': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(YodleeErrorSchema)),
            },
          },
          description:
            'Y003 : Account is locked, contact Yodlee customer care<br>Y001 : User name and password required',
        },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Cobrand Login',
      tags: ['Cobrand'],
    }),
    validator('json', toStandardSchemaV1(CobrandLoginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cobrand/logout',
    describeRoute({
      deprecated: false,
      description:
        'The cobrand logout service is used to log out the cobrand.<br>This service does not return a response. The HTTP response code is 204 (Success with no content).<br><b>Note:</b> This endpoint is deprecated for customers using the API Key-based authentication and is applicable only to customers who use the SAML-based authentication.<br>',
      operationId: 'cobrandLogout',
      responses: {
        '204': { content: {}, description: 'Logout successful' },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Cobrand Logout',
      tags: ['Cobrand'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cobrand/publicKey',
    describeRoute({
      deprecated: true,
      description:
        '<b>Refer GET /configs/publicKey.</b><br>The get public key service provides the customer the public key that should be used to encrypt the user credentials before sending it to Yodlee.<br>This endpoint is useful only for PKI enabled.<br>',
      operationId: 'getPublicKey',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(CobrandPublicKeyResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Public Key',
      tags: ['Cobrand'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
