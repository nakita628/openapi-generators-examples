import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const messengerHandler = new Hono()
  .post(
    '/messenger',
    sValidator(
      'json',
      type({
        access_token: type('string').describe(
          'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
        ),
        'applications?': type('string[]')
          .and(type('0 <= unknown[] <= 1'))
          .describe(
            'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
          ),
        external_id: type('string').describe(
          'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
        ),
        'name?': type('string').describe('Custom account name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/messenger/:external_id', sValidator('param', type({ external_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/messenger/:external_id',
    sValidator('param', type({ external_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messenger/:external_id',
    sValidator('param', type({ external_id: 'string' })),
    sValidator(
      'json',
      type({
        'access_token?': 'string',
        'applications?': 'string[]',
        'name?': type('string').describe('The new account name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
