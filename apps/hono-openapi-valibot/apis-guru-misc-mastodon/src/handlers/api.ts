import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccountSchema,
  ActivitySchema,
  AdminAccountSchema,
  AdminReportSchema,
  AnnouncementSchema,
  ApplicationSchema,
  AttachmentSchema,
  CardSchema,
  ContextSchema,
  ConversationSchema,
  EmojiSchema,
  ErrorSchema,
  FeaturedTagSchema,
  FilterSchema,
  IdentityProofSchema,
  InstanceSchema,
  ListSchema,
  NotificationSchema,
  PollSchema,
  PreferencesSchema,
  PushSubscriptionSchema,
  RelationshipSchema,
  ReportSchema,
  ScheduledStatusSchema,
  StatusSchema,
  TagSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/oembed',
    describeRoute({
      description: 'OEmbed as JSON',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardSchema) } },
          description: 'Success',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
    }),
    validator(
      'query',
      v.object({
        url: v.optional(v.string()),
        maxwidth: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '400',
          ),
          v.metadata({ default: 400 }),
        ),
        maxheight: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/proofs',
    describeRoute({
      description: 'View identity proof',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IdentityProofSchema) } },
          description: 'Success',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
    }),
    validator('query', v.partial(v.object({ provider: v.string(), username: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts',
    describeRoute({
      description:
        'Creates a user and account records. Returns an account access token for the app that initiated the request. The app should save this token for later, and should wait for the user to confirm their account by clicking a link in their email inbox.',
      responses: { '200': { description: 'Success' }, '401': { description: 'Unauthorized' } },
      security: [{ bearerAuth: [] }],
      tags: ['TODOSecurity', 'accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/relationships',
    describeRoute({
      description: 'Sets a private note on a user.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(RelationshipSchema)) } },
          description: 'Success.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unprocessable Entity',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator(
      'query',
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/search',
    describeRoute({
      description: 'Search for matching accounts by username or display name.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
          description: 'Accounts matching `q` in username or display name',
        },
        '503': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'resolve=true, but the domain part of the user@domain address is not a currently live website',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator(
      'query',
      v.object({
        q: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
        resolve: v.optional(v.string()),
        following: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/accounts/update_credentials',
    describeRoute({
      description: "Update the user's display and preferences.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description:
            'You should use `accounts/verify_credentials` to first obtain plaintext representations from within the `source` parameter, then allow the user to edit these plaintext representations before submitting them through this API. The server will generate the corresponding HTML.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unauthorized',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/verify_credentials',
    describeRoute({
      description: 'Test to make sure that the user token works.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description:
            'Note the extra `source` property, which is not visible on accounts other than your own. Also note that plain-text is used within `source` and HTML is used for their corresponding properties such as `note` and `fields`.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'Your credential verification will fail if the token is invalid or incorrect.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'Your user account is currently disabled, missing a confirmed email address, or pending approval.',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description:
            'Account record will be returned. Note that `acct` of local users does not include the domain name.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'If the instance is in whitelist mode and the Authorization header is missing or invalid',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Account does not exist',
        },
        '410': { description: 'Account is suspended' },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/block',
    describeRoute({
      description:
        'Block the given account. Clients should filter statuses from this account if received (e.g. due to a boost in the Home timeline).',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description: 'Successfully blocked, or account was already blocked',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/featured_tags',
    describeRoute({
      description: 'Tags featured by this account.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(FeaturedTagSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'Invalid or missing Authorization header, or instance is in whitelist mode and your token is not authorized with a user',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/follow',
    describeRoute({
      description:
        'Follow the given account. Can also be used to update whether to show reblogs or enable notifications.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description: 'Successfully followed, or account was already followed',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Trying to follow someone that you block or that blocks you',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/followers',
    describeRoute({
      description:
        'Accounts which follow the given account, if network is not hidden by the account owner.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'Invalid or missing Authorization header, or instance is in whitelist mode and your token is not authorized with a user',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Account is deleted or does not exist',
        },
        '410': { description: 'Account is suspended' },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/following',
    describeRoute({
      description:
        'Accounts which the given account is following, if network is not hidden by the account owner.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'Invalid or missing Authorization header, or instance is in whitelist mode and your token is not authorized with a user',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Account is deleted or does not exist',
        },
        '410': { description: 'Account is suspended' },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/identity_proofs',
    describeRoute({
      description: 'Array of IdentityProof',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(IdentityProofSchema)) } },
          description: 'Success',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Account is deleted or does not exist',
        },
        '410': { description: 'Account with given id is suspended' },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unprocessable Entity',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/lists',
    describeRoute({
      description: 'User lists that you have added this account to.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ListSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'Invalid or missing Authorization header, or instance is in whitelist mode and your token is not authorized with a user',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Account is deleted or does not exist',
        },
        '410': { description: 'Account is suspended' },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/mute',
    describeRoute({
      description:
        'Mute the given account. Clients should filter statuses and notifications from this account, if received (e.g. due to a boost in the Home timeline).',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description:
            'Successfully muted, or account was already muted. Note that you can call this API method again with notifications=false to update the relationship so that only statuses are muted.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/note',
    describeRoute({
      description: 'Sets a private note on a user.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description: 'Successfully unmuted, or account was already unmuted.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '422': { description: 'Unprocessable Entity' },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/pin',
    describeRoute({
      description:
        "Add the given account to the user's featured profiles. (Featured profiles are currently shown on the user's own public profile.)",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description: 'Successfully unmuted, or account was already unmuted.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Token is not authorized with a valid user or is missing a required scope',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'You are not following this account',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Account already endorsed',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/accounts/:id/statuses',
    describeRoute({
      description: 'Statuses posted to the given account.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(StatusSchema)) } },
          description:
            'Statuses posted to the given account. Public (for public statuses only), or user token + read:statuses (for private statuses the user is authorized to see)',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'Instance is in whitelist mode or running a version of Mastodon older than 2.7.0, and the Authorization header is invalid or missing',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Account is deleted or does not exist',
        },
        '410': { description: 'Account is suspended' },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/unblock',
    describeRoute({
      description:
        'Block the given account. Clients should filter statuses from this account if received (e.g. due to a boost in the Home timeline).',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description: 'Successfully unblocked, or account was already not blocked',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/unfollow',
    describeRoute({
      description: 'Unfollow the given account.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description: 'Successfully unfollowed, or account was already not followed',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/unmute',
    describeRoute({
      description: 'Unmute the given account.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description: 'Successfully unmuted, or account was already unmuted.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/accounts/:id/unpin',
    describeRoute({
      description: "Remove the given account from the user's featured profiles.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description: 'Successfully unmuted, or account was already unmuted.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '422': { description: 'Unprocessable Entity' },
      },
      security: [{ bearerAuth: [] }],
      tags: ['accounts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/admin/accounts',
    describeRoute({
      description:
        'View accounts matching certain criteria for filtering, up to 100 at a time. Pagination may be done with the HTTP Link header in the response.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AdminAccountSchema)) } },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          local: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          remote: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          by_domain: v.string(),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pending: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          disabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          silenced: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          suspended: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          staff: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          username: v.string(),
          display_name: v.string(),
          email: v.string(),
          ip: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/admin/accounts/:id',
    describeRoute({
      description: 'View admin-level information about the given account.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminAccountSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/action',
    describeRoute({
      description:
        'Perform an action against an account and log this action in the moderation history.',
      responses: { '200': { description: 'Success' } },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          report_id: v.pipe(
            v.string(),
            v.description('ID of an associated report that caused this action to be taken'),
          ),
          send_email_notification: v.pipe(
            v.boolean(),
            v.description(
              'Whether an email should be sent to the user with the above information.',
            ),
          ),
          text: v.pipe(
            v.string(),
            v.description('Additional text for clarification of why this action was taken'),
          ),
          type: v.pipe(
            v.picklist(['none', 'disable', 'silence', 'suspend']),
            v.description(
              'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
            ),
          ),
          warning_preset_id: v.pipe(v.string(), v.description('ID of a preset warning')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/approve',
    describeRoute({
      description: 'Approve the given local account if it is currently pending approval.',
      responses: { '200': { description: 'Success' } },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/enable',
    describeRoute({
      description: 'Re-enable a local account whose login is currently disabled.',
      responses: { '200': { description: 'Success' } },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/reject',
    describeRoute({
      description: 'Reject the given local account if it is currently pending approval.',
      responses: { '200': { description: 'Success' } },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/unsilence',
    describeRoute({
      description: 'Unsilence a currently silenced account.',
      responses: { '200': { description: 'Success' } },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/accounts/:id/unsuspend',
    describeRoute({
      description: 'Unsuspend a currently suspended account.',
      responses: { '200': { description: 'Success' } },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/admin/reports',
    describeRoute({
      description:
        'View all reports. Pagination may be done with HTTP Link header in the response.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AdminReportSchema)) } },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          resolved: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          account_id: v.string(),
          target_account_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/admin/reports/:id',
    describeRoute({
      description: 'View information about the report with the given ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminReportSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/reports/:id/assign_to_self',
    describeRoute({
      description: 'Claim the handling of this report to yourself.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminReportSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/reports/:id/reopen',
    describeRoute({
      description: 'Mark a report as resolved with no further action taken.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminReportSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/reports/:id/resolve',
    describeRoute({
      description: 'Mark a report as resolved with no further action taken.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminReportSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/admin/reports/:id/unassign',
    describeRoute({
      description: 'Unassign a report so that someone else can claim it.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AdminReportSchema) } },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/announcements',
    describeRoute({
      description: 'See all currently active announcements set by admins.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AnnouncementSchema)) } },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          with_dismissed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/announcements/:id/dismiss',
    describeRoute({
      description: 'Allows a user to mark the announcement as read.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/announcements/:id/reactions/:name',
    describeRoute({
      description: 'Allows a user to mark the announcement as read.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Success',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unprocessable Entity',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/announcements/:id/reactions/:name',
    describeRoute({
      description: 'Undo a react emoji to an announcement.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Success',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unprocessable Entity',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps',
    describeRoute({
      description: 'Create a new application to obtain OAuth2 credentials.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    client_id: v.string(),
                    client_secret: v.string(),
                    id: v.string(),
                    name: v.string(),
                    redirect_uri: v.string(),
                    vapid_key: v.string(),
                    website: v.string(),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'If a required parameter is missing or improperly formatted, the request will fail.',
        },
      },
      tags: ['apps'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps/verify_credentials',
    describeRoute({
      description: "Confirm that the app's OAuth2 credentials work.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationSchema) } },
          description:
            'If the Authorization header was provided with a valid token, you should see your app returned as an Application entity.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'If the Authorization header contains an invalid token, is malformed, or is not present, an error will be returned indicating an authorization failure.',
        },
      },
      security: [{ bearerAuth: [] }],
      tags: ['apps'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/blocks',
    describeRoute({
      description: 'Get blocked users.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
          description: 'success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          max_id: v.string(),
          since_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bookmarks',
    describeRoute({
      description: 'Statuses the user has bookmarked.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(StatusSchema)) } },
          description: 'success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          max_id: v.string(),
          since_id: v.string(),
          min_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/conversations',
    describeRoute({
      description: 'Show conversation.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ConversationSchema)) } },
          description: 'Success.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/conversations/:id',
    describeRoute({
      description: 'Remove converstation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Success.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/conversations/:id/read',
    describeRoute({
      description: 'Remove converstation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConversationSchema) } },
          description: 'The value of unread has been changed to false..',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/custom_emojis',
    describeRoute({
      description: 'Returns custom emojis that are available on the server.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(EmojiSchema)) } },
          description: 'List of Emojis',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/directory',
    describeRoute({
      description: 'List accounts visible in the directory.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
          description: 'List of accounts',
        },
      },
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        order: v.optional(v.picklist(['active', 'new']), 'active'),
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/domain_blocks',
    describeRoute({
      description: 'View domains the user has blocked.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          max_id: v.string(),
          since_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/domain_blocks',
    describeRoute({
      description:
        '"Block a domain to:\n- hide all public posts from it\n- hide all notifications from it\n- remove all followers from it\n- prevent following new users from it (but does not remove existing follows)"\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'If `domain` is not provided or contains spaces, the request will fail.',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/domain_blocks',
    describeRoute({
      description: "Remove a domain block, if it exists in the user's array of blocked domains.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'If `domain` is not provided or contains spaces, the request will fail.',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('query', v.object({ domain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/endorsements',
    describeRoute({
      description: 'Accounts that the user is currently featuring on their profile.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
          description:
            'Success. Because endorsement ids are private, you must parse the HTTP Link header to find next and previous pages.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/favourites',
    describeRoute({
      description: 'Statuses the user has favourited.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(StatusSchema)) } },
          description: 'success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.partial(v.object({ limit: v.string(), max_id: v.string(), min_id: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/featured_tags',
    describeRoute({
      description: 'View your featured tags.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(FeaturedTagSchema)) } },
          description: 'Success.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/featured_tags',
    describeRoute({
      description: 'Create a feature a tag.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FeaturedTagSchema) } },
          description: 'Success.',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'If name is not a valid hashtag, e.g. contains illegal characters or only numbers',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('json', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/featured_tags/suggestions',
    describeRoute({
      description: 'Shows your 10 most-used tags, with usage history for the past week.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(FeaturedTagSchema)) } },
          description: 'Success.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/featured_tags/:id',
    describeRoute({
      description: 'Unfeature a tag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description:
            'An empty object will be returned if the featured tag was successfully deleted.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'If the ID does not exist or is not owned by you',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filters',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(FilterSchema)) } },
          description: 'Excerpts of various filters in different contexts.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/filters',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'The newly-created filter will be returned.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'If phrase or context are not provided properly',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filters/:id',
    describeRoute({
      description: 'Get one filter.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Filter returned successfully.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Filter ID does not exist, or is not owned by you',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/filters/:id',
    describeRoute({
      description: 'Update a filter.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterSchema) } },
          description: 'Filter updated successfully.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Filter ID does not exist, or is not owned by you',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'If phrase or context are not provided properly',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/filters/:id',
    describeRoute({
      description: 'Delete a filter.',
      responses: {
        '200': {
          description:
            'The filter has been deleted successfully, so an empty object will be returned.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Filter ID does not exist, or is not owned by you',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/follow_requests',
    describeRoute({
      description: 'Pending Follows',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
          description: 'Accounts that are requesting a follow.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/follow_requests/:id/authorize',
    describeRoute({
      description: 'Accept Follow',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description:
            'Your Relationship with this account should be updated so that you are followed_by this account.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'No pending follow request from that user ID',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/follow_requests/:id/reject',
    describeRoute({
      description: 'Accept Follow',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description: 'Your Relationship with this Account should be unchanged.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'No pending follow request from that user ID',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/instance',
    describeRoute({
      description: 'Information about the server.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstanceSchema) } },
          description: 'Result',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/instance/activity',
    describeRoute({
      description: 'Instance activity over the last 3 months, binned weekly.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ActivitySchema)) } },
          description: 'Domains that this instance is aware of.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/instance/peers',
    describeRoute({
      description: 'Information about the server.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'Domains that this instance is aware of.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/lists',
    describeRoute({
      description: 'Fetch all lists that the user owns.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ListSchema)) } },
          description: 'Use id as a parameter for related API calls.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/lists',
    describeRoute({
      description: 'Change the title of a list, or which replies to show.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListSchema) } },
          description: 'A list was updated successfully',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unprocessable Entity',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'json',
      v.object({
        replies_policy: v.pipe(
          v.optional(v.picklist(['followed', 'list', 'none']), 'list'),
          v.description('Enumerable oneOf followed list none. Defaults to list.'),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('The title of the list to be created.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/lists',
    describeRoute({
      description: 'Create a new list.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListSchema) } },
          description: 'A list was created successfully',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'json',
      v.object({
        replies_policy: v.pipe(
          v.optional(v.picklist(['followed', 'list', 'none']), 'list'),
          v.description('Enumerable oneOf followed list none. Defaults to list.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the list to be created.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/lists',
    describeRoute({
      description: 'Delete a list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'A list was deleted successfully',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not found',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/lists/:id',
    describeRoute({
      description: 'Remove converstation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListSchema) } },
          description: 'The value of unread has been changed to false..',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/lists/:id/accounts',
    describeRoute({
      description: 'View accounts in List',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/lists/:id/accounts',
    describeRoute({
      description:
        'Add accounts to the given list. Note that the user must be following these accounts.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unprocessable Entity',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.object({
        account_ids: v.pipe(
          v.array(v.string()),
          v.description('Array of account IDs to add to the list.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/lists/:id/accounts',
    describeRoute({
      description: 'Remove accounts from the given list.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description:
            'Account was successfully removed from the list, or it was already not in the list.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unprocessable Entity',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        account_ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/markers',
    describeRoute({
      description: 'Get saved timeline position',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description:
            'Account was successfully removed from the list, or it was already not in the list.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        timeline: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.object({})),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/markers',
    describeRoute({
      description: 'Get saved timeline position',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description:
            'Account was successfully removed from the list, or it was already not in the list.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Conflict, If object is stale while being updated, an error will occur.',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/media',
    describeRoute({
      description: 'Creates an attachment to be used with a new status.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
          description:
            'Attachment created successfully. Note that the Attachment will be created even if the file is not understood correctly.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'File or file type is unsupported or invalid',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media/:id',
    describeRoute({
      description: 'Get an attachement.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
          description:
            'Attachment created successfully. Note that the Attachment will be created even if the file is not understood correctly.',
        },
        '206': {
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
          description: 'Attachment is not yet ready.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Attachment does not exist, is deleted, or was not created by you',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'File or file type is unsupported or invalid',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/media/:id',
    describeRoute({
      description: 'Update an Attachment, before it is attached to a status and posted.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
          description: 'Attachment updated successfully.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Attachment does not exist, is deleted, or was not created by you',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'File or file type is unsupported or invalid',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/mutes',
    describeRoute({
      description: 'Accounts the user has muted.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccountSchema)) } },
          description: 'success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.partial(v.object({ limit: v.string(), max_id: v.string(), since_id: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notifications',
    describeRoute({
      description:
        'Notifications concerning the user. This API returns Link headers containing links to the next/previous page. However, the links can also be constructed dynamically using query params and id values.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NotificationSchema)) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
        exclude_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        account_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notifications/clear',
    describeRoute({
      description: 'Clear all notifications from the server.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notifications/:id',
    describeRoute({
      description: 'View information about a notification with a given ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notifications/:id/dismiss',
    describeRoute({
      description: 'Clear a single notification from the server.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationSchema) } },
          description: 'Notification with given ID successfully dismissed',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/polls/:id',
    describeRoute({
      description: 'View a poll.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PollSchema) } },
          description: 'Get one poll.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: "Poll does not exist, or poll's parent status is private",
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/polls/:id',
    describeRoute({
      description: 'Vote on a poll.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PollSchema) } },
          description: 'Get one poll.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: "Poll does not exist, or poll's parent status is private.",
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Already voted or poll is expired.',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', v.object({ choices: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/preferences',
    describeRoute({
      description: 'Shows your 10 most-used tags, with usage history for the past week.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PreferencesSchema) } },
          description: 'Success.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push/subscription',
    describeRoute({
      description: 'View the PushSubscription currently associated with this access token.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PushSubscriptionSchema) } },
          description: 'Get one PushSubscription',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/push/subscription',
    describeRoute({
      description:
        'Updates the current push subscription. Only the data part can be updated. To change fundamentals, a new subscription must be created instead.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PushSubscriptionSchema) } },
          description: 'Updating a PushSubscription to only receive mention alerts',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('json', v.object({ data: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push/subscription',
    describeRoute({
      description:
        'Add a Web Push API subscription to receive notifications. Each access token can have one push subscription. If you create a new subscription, the old subscription is deleted.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PushSubscriptionSchema) } },
          description: 'PushSubscription created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('json', v.object({ data: v.string(), subscription: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/push/subscription',
    describeRoute({
      description:
        'Updates the current push subscription. Only the data part can be updated. To change fundamentals, a new subscription must be created instead.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Updating a PushSubscription to only receive mention alerts',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/reports',
    describeRoute({
      description: 'File a report.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportSchema) } },
          description: 'Successfully reported.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'json',
      v.object({
        account_id: v.pipe(v.string(), v.description('ID of the account to report')),
        comment: v.optional(
          v.pipe(v.string(), v.description('Reason for the report (default max 1000 characters)')),
        ),
        forward: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If the account is remote, should the report be forwarded to the remote admin?',
            ),
          ),
        ),
        status_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Array of Statuses to attach to the report, for context'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduled_statuses',
    describeRoute({
      description: 'View scheduled statuses',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ScheduledStatusSchema)) } },
          description: 'Get scheduled statuses.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/scheduled_statuses/:id',
    describeRoute({
      description: 'View a single scheduled status',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScheduledStatusSchema) } },
          description: 'Success.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/scheduled_statuses/:id',
    describeRoute({
      description: 'View a single scheduled status',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScheduledStatusSchema) } },
          description: 'Success.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unprocessable Entity',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          scheduled_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/scheduled_statuses/:id',
    describeRoute({
      description: 'Cancel a scheduled status',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Success.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.union([StatusSchema, ScheduledStatusSchema])),
            },
          },
          description:
            'Status will be posted with chosen parameters. If scheduled_at is provided, then a ScheduledStatus will be returned instead.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    validator(
      'json',
      v.array(
        v.partial(
          v.object({
            in_reply_to_id: v.pipe(
              v.string(),
              v.description('ID of the status being replied to, if status is a reply'),
            ),
            language: v.pipe(v.string(), v.description('ISO 639 language code for this status.')),
            media_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
              ),
            ),
            poll: v.array(v.object({})),
            scheduled_at: v.pipe(
              v.string(),
              v.description(
                'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
              ),
            ),
            sensitive: v.pipe(
              v.boolean(),
              v.description('Mark status and attached media as sensitive?'),
            ),
            spoiler_text: v.pipe(
              v.string(),
              v.description(
                'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
              ),
            ),
            status: v.pipe(
              v.string(),
              v.description(
                'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
              ),
            ),
            visibility: v.pipe(
              v.picklist(['public', 'unlisted', 'private', 'direct']),
              v.description(
                'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
              ),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statuses/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description:
            'Status will be posted with chosen parameters. If scheduled_at is provided, then a ScheduledStatus will be returned instead.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private.',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/statuses/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description:
            'Status will be posted with chosen parameters. If scheduled_at is provided, then a ScheduledStatus will be returned instead.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private.',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/bookmark',
    describeRoute({
      description: 'Privately bookmark a status.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description: 'Status bookmarked',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statuses/:id/context',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContextSchema) } },
          description: 'Success',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/favourite',
    describeRoute({
      description: 'Add a status to your favourites list.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statuses/:id/favourited_by',
    describeRoute({
      description: 'View who favourited a given status.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Success',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/mute',
    describeRoute({
      description:
        'Do not receive notifications for the thread that this status is part of. Must be a thread in which you are a participant.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description: "Status's conversation muted, or was already muted",
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/pin',
    describeRoute({
      description: 'Feature one of your own public statuses at the top of your profile.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description:
            'Status pinned. Note the status is not a reblog and its authoring account is your own.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'Status is not owned by you, or is not public. You cannot pin one of your private statuses because private statuses cannot be fetched from remote sites, and must be delivered.',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/reblog',
    describeRoute({
      description: 'Reshare a status.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description:
            'Status has been reblogged. Note that the top-level id has changed. The id of the boosted status is now inside the reblog property. The top-level id is the id of the reblog itself. Also note that reblogs cannot be pinned.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          visibility: v.pipe(
            v.string(),
            v.description(
              'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statuses/:id/reblogged_by',
    describeRoute({
      description: 'View who boosted a given status.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Success',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/unbookmark',
    describeRoute({
      description: 'Remove a status from your private bookmarks.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description: 'Status unbookmarked',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/unfavourite',
    describeRoute({
      description: 'Remove a status from your favourites list.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/unmute',
    describeRoute({
      description: "Status's conversation unmuted, or was already unmuted",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description: "Status's conversation muted, or was already muted",
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/unpin',
    describeRoute({
      description: 'Unfeature a status from the top of your profile.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description: 'Status unpinned, or was already not pinned',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statuses/:id/unreblog',
    describeRoute({
      description: 'Undo a reshare of a status.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusSchema) } },
          description: 'Status no longer reblogged',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Status does not exist, is deleted, or is private',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/suggestions',
    describeRoute({
      description:
        'Accounts the user has had past positive interactions with, but is not yet following.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Success.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/suggestions/:id',
    describeRoute({
      description: 'Delete user suggestion',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Successfully removed',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/home',
    describeRoute({
      description: 'View statuses from followed users.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(StatusSchema)) } },
          description: 'Get statuses for home.',
        },
        '206': { description: 'Home feed is regenerating' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/list/:list_id',
    describeRoute({
      description: 'View statuses in the given list timeline.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(StatusSchema)) } },
          description: 'Statuses in this list will be returned..',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator('param', v.object({ list_id: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/public',
    describeRoute({
      description: 'Public timeline',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(StatusSchema)) } },
          description: 'get statuses.',
        },
      },
    }),
    validator(
      'query',
      v.object({
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        remote: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        only_media: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/timelines/tag/:hashtag',
    describeRoute({
      description: 'View public statuses containing the given hashtag.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(StatusSchema)) } },
          description: 'Get statuses.',
        },
      },
    }),
    validator('param', v.object({ hashtag: v.string() })),
    validator(
      'query',
      v.object({
        local: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        remote: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        only_media: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/trends',
    describeRoute({
      description: 'Tags that are being used more frequently within the past week.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(TagSchema)) } },
          description: 'Domains that this instance is aware of.',
        },
      },
    }),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/search',
    describeRoute({
      description: 'Search results',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    accounts: v.array(AccountSchema),
                    hashtags: v.array(StatusSchema),
                    statuses: v.array(TagSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Result',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid or missing Authorization header',
        },
      },
      security: [{ bearerAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        q: v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        resolve: v.optional(v.string()),
        following: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        account_id: v.optional(v.string()),
        max_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
        type: v.optional(v.picklist(['accounts', 'hashtags', 'statuses'])),
        exclude_unreviewed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
