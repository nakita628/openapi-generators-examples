import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _401ResponseSchema,
  _403ResponseSchema,
  MessengerAccountResponseSchema,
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

export const messengerHandler = new Hono()
  .post(
    '/messenger',
    describeRoute({
      operationId: 'CreateMessengerAccount',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessengerAccountResponseSchema)),
            },
          },
          description: 'Created.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(
                      Type.String({
                        examples: ['Found errors validating 1 of your submitted parameters.'],
                      }),
                    ),
                    instance: Type.Optional(Type.String({ examples: [null] })),
                    invalid_params: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(Type.String({ examples: ['external_id'] })),
                          reason: Type.Optional(
                            Type.String({ examples: ['Missing `external_id` field'] }),
                          ),
                        }),
                      ),
                    ),
                    title: Type.Optional(
                      Type.String({ examples: ["Your request parameters didn't validate."] }),
                    ),
                    type: Type.Optional(
                      Type.String({
                        examples: ['https://www.nexmo.com/messages/Errors#InvalidParams'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_403ResponseSchema)) },
          },
          description: 'Forbidden.',
        },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Create a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          access_token: Type.String({
            description:
              'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
            examples: ['myAccessToken'],
          }),
          applications: Type.Optional(
            Type.Array(Type.String(), {
              minItems: 0,
              maxItems: 1,
              description:
                'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
              examples: [['optionalApplicationId']],
            }),
          ),
          external_id: Type.String({
            description:
              'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
            examples: ['12345678'],
          }),
          name: Type.Optional(
            Type.String({ description: 'Custom account name', examples: ['optionalName'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messenger/:external_id',
    describeRoute({
      operationId: 'GetMessengerAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessengerAccountResponseSchema)),
            },
          },
          description: 'OK.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '404': { description: 'Not Found.' },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Retrieve a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ external_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messenger/:external_id',
    describeRoute({
      operationId: 'DeleteMessengerAccount',
      responses: {
        '204': { description: 'No Content.' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_403ResponseSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': { description: 'Not Found.' },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Delete a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ external_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messenger/:external_id',
    describeRoute({
      operationId: 'UpdateMessengerAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    access_token: Type.String({
                      description: 'The provider access token',
                      examples: ['updatedAccessToken'],
                    }),
                    api_key: Type.String({
                      description: 'The external api key for this account',
                      examples: ['abcd1234'],
                    }),
                    applications: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'The array of associated application ids',
                        examples: [['newApplicationId']],
                      }),
                    ),
                    external_id: Type.String({
                      description:
                        'The external identifier for this account. In this case it is the Facebook Page ID.',
                      examples: ['12345678'],
                    }),
                    name: Type.Optional(
                      Type.String({ description: 'The account name', examples: ['newName'] }),
                    ),
                    provider: Type.String({
                      description: 'The provider (will be `messenger`).',
                      examples: ['messenger'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    detail: Type.Optional(
                      Type.String({
                        examples: ['Found errors validating 1 of your submitted parameters.'],
                      }),
                    ),
                    instance: Type.Optional(Type.String({ examples: [null] })),
                    invalid_params: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(Type.String({ examples: ['external_id'] })),
                          reason: Type.Optional(
                            Type.String({
                              examples: ["'external_id' parameter cannot be changed"],
                            }),
                          ),
                        }),
                      ),
                    ),
                    title: Type.Optional(
                      Type.String({ examples: ["Your request parameters didn't validate."] }),
                    ),
                    type: Type.Optional(
                      Type.String({
                        examples: ['https://www.nexmo.com/messages/Errors#InvalidParams'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Bad Request.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(_403ResponseSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': { description: 'Not Found.' },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Update a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ external_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          access_token: Type.Optional(Type.String({ examples: ['updatedAccessToken'] })),
          applications: Type.Optional(
            Type.Array(Type.String(), { examples: [['newApplicationId']] }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The new account name', examples: ['newName'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
