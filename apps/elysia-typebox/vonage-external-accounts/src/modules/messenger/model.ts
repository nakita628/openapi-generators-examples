import { t, type UnwrapSchema } from 'elysia'

export const MessengerModel = {
  CreateMessengerAccountBody: t.Object({
    access_token: t.String({
      example: 'myAccessToken',
      description:
        'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
    }),
    applications: t.Optional(
      t.Array(t.String(), {
        minItems: 0,
        maxItems: 1,
        example: ['optionalApplicationId'],
        description:
          'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
      }),
    ),
    external_id: t.String({
      example: '12345678',
      description:
        'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
    }),
    name: t.Optional(t.String({ example: 'optionalName', description: 'Custom account name' })),
  }),
  CreateMessengerAccountResponse400: t.Object({
    detail: t.Optional(
      t.String({ example: 'Found errors validating 1 of your submitted parameters.' }),
    ),
    instance: t.Optional(t.String({ example: null })),
    invalid_params: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: 'external_id' })),
          reason: t.Optional(t.String({ example: 'Missing `external_id` field' })),
        }),
      ),
    ),
    title: t.Optional(t.String({ example: "Your request parameters didn't validate." })),
    type: t.Optional(t.String({ example: 'https://www.nexmo.com/messages/Errors#InvalidParams' })),
  }),
  GetMessengerAccountParams: t.Object({ external_id: t.String() }),
  DeleteMessengerAccountParams: t.Object({ external_id: t.String() }),
  UpdateMessengerAccountParams: t.Object({ external_id: t.String() }),
  UpdateMessengerAccountBody: t.Object({
    access_token: t.Optional(t.String({ example: 'updatedAccessToken' })),
    applications: t.Optional(t.Array(t.String(), { example: ['newApplicationId'] })),
    name: t.Optional(t.String({ example: 'newName', description: 'The new account name' })),
  }),
  UpdateMessengerAccountResponse200: t.Object({
    access_token: t.String({
      example: 'updatedAccessToken',
      description: 'The provider access token',
    }),
    api_key: t.String({
      example: 'abcd1234',
      description: 'The external api key for this account',
    }),
    applications: t.Optional(
      t.Array(t.String(), {
        example: ['newApplicationId'],
        description: 'The array of associated application ids',
      }),
    ),
    external_id: t.String({
      example: '12345678',
      description:
        'The external identifier for this account. In this case it is the Facebook Page ID.',
    }),
    name: t.Optional(t.String({ example: 'newName', description: 'The account name' })),
    provider: t.String({
      example: 'messenger',
      description: 'The provider (will be `messenger`).',
    }),
  }),
  UpdateMessengerAccountResponse400: t.Object({
    detail: t.Optional(
      t.String({ example: 'Found errors validating 1 of your submitted parameters.' }),
    ),
    instance: t.Optional(t.String({ example: null })),
    invalid_params: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: 'external_id' })),
          reason: t.Optional(t.String({ example: "'external_id' parameter cannot be changed" })),
        }),
      ),
    ),
    title: t.Optional(t.String({ example: "Your request parameters didn't validate." })),
    type: t.Optional(t.String({ example: 'https://www.nexmo.com/messages/Errors#InvalidParams' })),
  }),
} as const

export type MessengerModel = {
  [k in keyof typeof MessengerModel]: UnwrapSchema<(typeof MessengerModel)[k]>
}
