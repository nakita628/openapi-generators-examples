import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(MessengerAccountResponseSchema) } },
          description: 'Created.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  detail: z
                    .string()
                    .meta({ examples: ['Found errors validating 1 of your submitted parameters.'] })
                    .exactOptional(),
                  instance: z
                    .string()
                    .meta({ examples: [null] })
                    .exactOptional(),
                  invalid_params: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ examples: ['external_id'] })
                          .exactOptional(),
                        reason: z
                          .string()
                          .meta({ examples: ['Missing `external_id` field'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ examples: ["Your request parameters didn't validate."] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['https://www.nexmo.com/messages/Errors#InvalidParams'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Bad Request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(_401ResponseSchema) } },
          description: 'Unauthorized.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(_403ResponseSchema) } },
          description: 'Forbidden.',
        },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Create a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator(
      'json',
      z.object({
        access_token: z
          .string()
          .meta({
            description:
              'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
            examples: ['myAccessToken'],
          }),
        applications: z
          .array(z.string())
          .min(0)
          .max(1)
          .meta({
            description:
              'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
            examples: [['optionalApplicationId']],
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
            examples: ['12345678'],
          }),
        name: z
          .string()
          .meta({ description: 'Custom account name', examples: ['optionalName'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messenger/:external_id',
    describeRoute({
      operationId: 'GetMessengerAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MessengerAccountResponseSchema) } },
          description: 'OK.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(_401ResponseSchema) } },
          description: 'Unauthorized.',
        },
        '404': { description: 'Not Found.' },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Retrieve a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator('param', z.object({ external_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messenger/:external_id',
    describeRoute({
      operationId: 'DeleteMessengerAccount',
      responses: {
        '204': { description: 'No Content.' },
        '401': {
          content: { 'application/json': { schema: resolver(_401ResponseSchema) } },
          description: 'Unauthorized.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(_403ResponseSchema) } },
          description: 'Forbidden.',
        },
        '404': { description: 'Not Found.' },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Delete a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator('param', z.object({ external_id: z.string() })),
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
                z.object({
                  access_token: z
                    .string()
                    .meta({
                      description: 'The provider access token',
                      examples: ['updatedAccessToken'],
                    }),
                  api_key: z
                    .string()
                    .meta({
                      description: 'The external api key for this account',
                      examples: ['abcd1234'],
                    }),
                  applications: z
                    .array(z.string())
                    .meta({
                      description: 'The array of associated application ids',
                      examples: [['newApplicationId']],
                    })
                    .exactOptional(),
                  external_id: z
                    .string()
                    .meta({
                      description:
                        'The external identifier for this account. In this case it is the Facebook Page ID.',
                      examples: ['12345678'],
                    }),
                  name: z
                    .string()
                    .meta({ description: 'The account name', examples: ['newName'] })
                    .exactOptional(),
                  provider: z
                    .string()
                    .meta({
                      description: 'The provider (will be `messenger`).',
                      examples: ['messenger'],
                    }),
                }),
              ),
            },
          },
          description: 'OK.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  detail: z
                    .string()
                    .meta({ examples: ['Found errors validating 1 of your submitted parameters.'] })
                    .exactOptional(),
                  instance: z
                    .string()
                    .meta({ examples: [null] })
                    .exactOptional(),
                  invalid_params: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ examples: ['external_id'] })
                          .exactOptional(),
                        reason: z
                          .string()
                          .meta({ examples: ["'external_id' parameter cannot be changed"] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ examples: ["Your request parameters didn't validate."] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['https://www.nexmo.com/messages/Errors#InvalidParams'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Bad Request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(_401ResponseSchema) } },
          description: 'Unauthorized.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(_403ResponseSchema) } },
          description: 'Forbidden.',
        },
        '404': { description: 'Not Found.' },
      },
      security: [{ bearerAuth: [] }, { basicAuth: [] }],
      summary: 'Update a Messenger account',
      tags: ['Facebook Messenger'],
    }),
    validator('param', z.object({ external_id: z.string() })),
    validator(
      'json',
      z.object({
        access_token: z
          .string()
          .meta({ examples: ['updatedAccessToken'] })
          .exactOptional(),
        applications: z
          .array(z.string())
          .meta({ examples: [['newApplicationId']] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The new account name', examples: ['newName'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
