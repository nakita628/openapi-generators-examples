import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  EnforcedTlsRequestResponseSchema,
  EventWebhookUpdateOauthRequestSchema,
  ParseSettingSchema,
  UserProfileSchema,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/user/account',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/credits',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/email',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/email',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            email: v.pipe(
              v.string(),
              v.description('The new email address that you would like to use for your account.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ email: 'example@example.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/password',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          new_password: v.pipe(
            v.string(),
            v.description('The new password you would like to use for your account.'),
          ),
          old_password: v.pipe(v.string(), v.description('The old password for your account.')),
        }),
        v.metadata({ examples: [{ new_password: 'new_password', old_password: 'old_password' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/profile',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/profile',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/scheduled_sends',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/scheduled_sends',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          batch_id: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]/)),
            v.description('The batch ID is the identifier that your scheduled mail sends share.'),
          ),
          status: v.pipe(
            v.optional(v.picklist(['pause', 'cancel']), 'pause'),
            v.description(
              'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
            ),
          ),
        }),
        v.metadata({ examples: [{ batch_id: 'YOUR_BATCH_ID', status: 'pause' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/scheduled_sends/:batch_id',
    sValidator('param', v.object({ batch_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/scheduled_sends/:batch_id',
    sValidator('param', v.object({ batch_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/scheduled_sends/:batch_id',
    sValidator('param', v.object({ batch_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          status: v.pipe(
            v.picklist(['cancel', 'pause']),
            v.description('The status you would like the scheduled send to have.'),
          ),
        }),
        v.metadata({ examples: [{ status: 'pause' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/settings/enforced_tls',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/settings/enforced_tls',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator('json', EnforcedTlsRequestResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/username',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/username',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            username: v.pipe(
              v.string(),
              v.description('The new username you would like to use for your account.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ username: 'test_username' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/event/settings',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/webhooks/event/settings',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator('json', EventWebhookUpdateOauthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/event/settings/signed',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/webhooks/event/settings/signed',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(v.object({ enabled: v.boolean() }), v.metadata({ examples: [{ enabled: true }] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/webhooks/event/test',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            oauth_client_id: v.pipe(
              v.string(),
              v.description(
                'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
              ),
            ),
            oauth_client_secret: v.pipe(
              v.string(),
              v.description(
                'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
              ),
            ),
            oauth_token_url: v.pipe(
              v.string(),
              v.description(
                'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
              ),
            ),
            url: v.pipe(
              v.string(),
              v.description('The URL where you would like the test notification to be sent.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              oauth_client_id: 'nisi',
              oauth_client_secret: 'veniam commodo ex sunt',
              oauth_token_url: 'dolor Duis',
              url: 'mollit non ipsum magna',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/parse/settings',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/webhooks/parse/settings',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator('json', ParseSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/parse/settings/:hostname',
    sValidator('param', v.object({ hostname: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/webhooks/parse/settings/:hostname',
    sValidator('param', v.object({ hostname: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/webhooks/parse/settings/:hostname',
    sValidator('param', v.object({ hostname: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator('json', ParseSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/parse/stats',
    sValidator(
      'query',
      v.object({
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
        start_date: v.string(),
        end_date: v.optional(v.string(), 'The day the request is made.'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
