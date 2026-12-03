import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  EnforcedTlsRequestResponseSchema,
  EventWebhookUpdateOauthRequestSchema,
  ParseSettingSchema,
  UserProfileSchema,
} from '../components'

export const userHandler = new Hono()
  .get('/user/account', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/user/credits', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/user/email', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/email',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'email?': type('string').describe(
          'The new email address that you would like to use for your account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/password',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        new_password: type('string').describe(
          'The new password you would like to use for your account.',
        ),
        old_password: type('string').describe('The old password for your account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/profile', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/user/profile',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/scheduled_sends',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/scheduled_sends',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        batch_id: type('string')
          .and(/^[a-zA-Z0-9]/)
          .describe('The batch ID is the identifier that your scheduled mail sends share.'),
        status: type("'pause' | 'cancel'").describe(
          'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/scheduled_sends/:batch_id',
    sValidator('param', type({ batch_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/scheduled_sends/:batch_id',
    sValidator('param', type({ batch_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/scheduled_sends/:batch_id',
    sValidator('param', type({ batch_id: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        status: type("'cancel' | 'pause'").describe(
          'The status you would like the scheduled send to have.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/settings/enforced_tls',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/settings/enforced_tls',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', EnforcedTlsRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/username', sValidator('header', type({ 'on-behalf-of?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/username',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'username?': type('string').describe(
          'The new username you would like to use for your account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/event/settings',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/webhooks/event/settings',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', EventWebhookUpdateOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/event/settings/signed',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/webhooks/event/settings/signed',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', type({ enabled: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/webhooks/event/test',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'oauth_client_id?': type('string').describe(
          'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
        ),
        'oauth_client_secret?': type('string').describe(
          'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
        ),
        'oauth_token_url?': type('string').describe(
          'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
        ),
        'url?': type('string').describe(
          'The URL where you would like the test notification to be sent.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/parse/settings',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/webhooks/parse/settings',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', ParseSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/parse/settings/:hostname',
    sValidator('param', type({ hostname: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/webhooks/parse/settings/:hostname',
    sValidator('param', type({ hostname: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/webhooks/parse/settings/:hostname',
    sValidator('param', type({ hostname: 'string' })),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator('json', ParseSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/parse/stats',
    sValidator(
      'query',
      type({
        'limit?': 'string',
        'offset?': 'string',
        'aggregated_by?': "'day' | 'week' | 'month'",
        start_date: 'string',
        'end_date?': 'string',
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
