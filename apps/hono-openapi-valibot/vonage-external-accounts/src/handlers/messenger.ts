import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    detail: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['Found errors validating 1 of your submitted parameters.'],
                      }),
                    ),
                    instance: v.pipe(v.string(), v.metadata({ examples: [null] })),
                    invalid_params: v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
                          reason: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Missing `external_id` field'] }),
                          ),
                        }),
                      ),
                    ),
                    title: v.pipe(
                      v.string(),
                      v.metadata({ examples: ["Your request parameters didn't validate."] }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.metadata({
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
      v.object({
        access_token: v.pipe(
          v.string(),
          v.description(
            'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
          ),
          v.metadata({ examples: ['myAccessToken'] }),
        ),
        applications: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(1)),
            v.description(
              'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
            ),
            v.metadata({ examples: [['optionalApplicationId']] }),
          ),
        ),
        external_id: v.pipe(
          v.string(),
          v.description(
            'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
          ),
          v.metadata({ examples: ['12345678'] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom account name'),
            v.metadata({ examples: ['optionalName'] }),
          ),
        ),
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
    validator('param', v.object({ external_id: v.string() })),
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
    validator('param', v.object({ external_id: v.string() })),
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
                v.object({
                  access_token: v.pipe(
                    v.string(),
                    v.description('The provider access token'),
                    v.metadata({ examples: ['updatedAccessToken'] }),
                  ),
                  api_key: v.pipe(
                    v.string(),
                    v.description('The external api key for this account'),
                    v.metadata({ examples: ['abcd1234'] }),
                  ),
                  applications: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description('The array of associated application ids'),
                      v.metadata({ examples: [['newApplicationId']] }),
                    ),
                  ),
                  external_id: v.pipe(
                    v.string(),
                    v.description(
                      'The external identifier for this account. In this case it is the Facebook Page ID.',
                    ),
                    v.metadata({ examples: ['12345678'] }),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The account name'),
                      v.metadata({ examples: ['newName'] }),
                    ),
                  ),
                  provider: v.pipe(
                    v.string(),
                    v.description('The provider (will be `messenger`).'),
                    v.metadata({ examples: ['messenger'] }),
                  ),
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
                v.partial(
                  v.object({
                    detail: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['Found errors validating 1 of your submitted parameters.'],
                      }),
                    ),
                    instance: v.pipe(v.string(), v.metadata({ examples: [null] })),
                    invalid_params: v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
                          reason: v.pipe(
                            v.string(),
                            v.metadata({ examples: ["'external_id' parameter cannot be changed"] }),
                          ),
                        }),
                      ),
                    ),
                    title: v.pipe(
                      v.string(),
                      v.metadata({ examples: ["Your request parameters didn't validate."] }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.metadata({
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
    validator('param', v.object({ external_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          access_token: v.pipe(v.string(), v.metadata({ examples: ['updatedAccessToken'] })),
          applications: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['newApplicationId']] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The new account name'),
            v.metadata({ examples: ['newName'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
