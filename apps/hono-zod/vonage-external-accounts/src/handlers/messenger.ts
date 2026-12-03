import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const messengerHandler = new Hono()
  .post(
    '/messenger',
    sValidator(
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
    sValidator('param', z.object({ external_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messenger/:external_id',
    sValidator('param', z.object({ external_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messenger/:external_id',
    sValidator('param', z.object({ external_id: z.string() })),
    sValidator(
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
