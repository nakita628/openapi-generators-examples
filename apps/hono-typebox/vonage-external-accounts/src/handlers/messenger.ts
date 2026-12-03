import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const messengerHandler = new Hono()
  .post(
    '/messenger',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messenger/:external_id',
    tbValidator('param', Type.Object({ external_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messenger/:external_id',
    tbValidator('param', Type.Object({ external_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messenger/:external_id',
    tbValidator('param', Type.Object({ external_id: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
