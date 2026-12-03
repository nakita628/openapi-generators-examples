import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  _401ResponseSchema,
  _403ResponseSchema,
  MessengerAccountResponseSchema,
} from '../components'

export const messengerHandler = new Hono()
  .post(
    '/messenger',
    describeRoute({
      operationId: 'CreateMessengerAccount',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessengerAccountResponseSchema)),
            },
          },
          description: 'Created.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Found errors validating 1 of your submitted parameters.',
                        ],
                      }),
                    ),
                    instance: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: [null] }),
                    ),
                    invalid_params: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['external_id'] }),
                          ),
                          reason: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['Missing `external_id` field'],
                            }),
                          ),
                        }),
                      ),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ["Your request parameters didn't validate."],
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['https://www.nexmo.com/messages/Errors#InvalidParams'],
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403ResponseSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String.annotate({
            description:
              'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
            jsonSchemaExamples: ['myAccessToken'],
          }),
          applications: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(0), Schema.isMaxLength(1))
              .annotate({
                description:
                  'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
                jsonSchemaExamples: [['optionalApplicationId']],
              }),
          ),
          external_id: Schema.String.annotate({
            description:
              'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
            jsonSchemaExamples: ['12345678'],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom account name',
              jsonSchemaExamples: ['optionalName'],
            }),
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
              schema: resolver(Schema.toStandardSchemaV1(MessengerAccountResponseSchema)),
            },
          },
          description: 'OK.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '404': { description: 'Not Found.' },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Retrieve a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403ResponseSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': { description: 'Not Found.' },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Delete a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.String.annotate({
                      description: 'The provider access token',
                      jsonSchemaExamples: ['updatedAccessToken'],
                    }),
                    api_key: Schema.String.annotate({
                      description: 'The external api key for this account',
                      jsonSchemaExamples: ['abcd1234'],
                    }),
                    applications: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The array of associated application ids',
                        jsonSchemaExamples: [['newApplicationId']],
                      }),
                    ),
                    external_id: Schema.String.annotate({
                      description:
                        'The external identifier for this account. In this case it is the Facebook Page ID.',
                      jsonSchemaExamples: ['12345678'],
                    }),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The account name',
                        jsonSchemaExamples: ['newName'],
                      }),
                    ),
                    provider: Schema.String.annotate({
                      description: 'The provider (will be `messenger`).',
                      jsonSchemaExamples: ['messenger'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    detail: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Found errors validating 1 of your submitted parameters.',
                        ],
                      }),
                    ),
                    instance: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: [null] }),
                    ),
                    invalid_params: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['external_id'] }),
                          ),
                          reason: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ["'external_id' parameter cannot be changed"],
                            }),
                          ),
                        }),
                      ),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ["Your request parameters didn't validate."],
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['https://www.nexmo.com/messages/Errors#InvalidParams'],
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401ResponseSchema)) },
          },
          description: 'Unauthorized.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403ResponseSchema)) },
          },
          description: 'Forbidden.',
        },
        '404': { description: 'Not Found.' },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Update a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['updatedAccessToken'] }),
          ),
          applications: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['newApplicationId']] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new account name',
              jsonSchemaExamples: ['newName'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
