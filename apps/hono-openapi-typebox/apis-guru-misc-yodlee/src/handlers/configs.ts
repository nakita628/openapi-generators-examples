import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConfigsNotificationResponseSchema,
  ConfigsPublicKeyResponseSchema,
  CreateConfigsNotificationEventRequestSchema,
  UpdateConfigsNotificationEventRequestSchema,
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

export const configsHandler = new Hono()
  .get(
    '/configs/notifications/events',
    describeRoute({
      deprecated: false,
      description:
        'The get events service provides the list of events for which consumers subscribed to receive notifications. <br>',
      operationId: 'getSubscribedNotificationEvents',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(ConfigsNotificationResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Subscribed Notification Events',
      tags: ['Configs'],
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
    '/configs/notifications/events/:eventName',
    describeRoute({
      deprecated: false,
      description:
        'The update events service is used to update the callback URL.<br>If the callback URL is invalid or inaccessible, the subscription will be unsuccessful, and an error will be thrown.<br><br><b>Note:</b> <li>The content type has to be passed as application/json for the body parameter. <br>',
      operationId: 'updateSubscribedNotificationEvent',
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
      summary: 'Update Notification Subscription',
      tags: ['Configs'],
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
    validator('json', toStandardSchemaV1(UpdateConfigsNotificationEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/notifications/events/:eventName',
    describeRoute({
      deprecated: false,
      description:
        'The subscribe events service is used to subscribe to an event for receiving notifications.<br>The callback URL, where the notification will be posted should be provided to this service.<br>If the callback URL is invalid or inaccessible, the subscription will be unsuccessful, and an error will be thrown.<br>Customers can subscribe to REFRESH,DATA_UPDATES and AUTO_REFRESH_UPDATES event.<br><br><b>Notes:</b><li>This service is not available in developer sandbox/test environment and will be made available for testing in your dedicated environment, once the contract is signed.<li>The content type has to be passed as application/json for the body parameter.</li>',
      operationId: 'createSubscriptionNotificationEvent',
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
      summary: 'Subscribe For Notification Event',
      tags: ['Configs'],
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
    validator('json', toStandardSchemaV1(CreateConfigsNotificationEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/configs/notifications/events/:eventName',
    describeRoute({
      deprecated: false,
      description: 'The delete events service is used to unsubscribe from an events service.<br>',
      operationId: 'deleteSubscribedNotificationEvent',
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
      summary: 'Delete Notification Subscription',
      tags: ['Configs'],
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
  .get(
    '/configs/publicKey',
    describeRoute({
      deprecated: false,
      description:
        'The get public key service provides the public key that should be used to encrypt user credentials while invoking POST /providerAccounts and PUT /providerAccounts endpoints.<br>This service will only work if the PKI (public key infrastructure) feature is enabled for the customer.<br><br><b>Note:</b><li> The key in the response is a string in PEM format.</li><li>This endpoint is not available in the Sandbox environment and it is useful only if the PKI feature is enabled.</li>',
      operationId: 'getPublicEncryptionKey',
      responses: {
        '200': {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(ConfigsPublicKeyResponseSchema)),
            },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Get Public Key',
      tags: ['Configs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
