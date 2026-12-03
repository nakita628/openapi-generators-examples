import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ActiveWidgetSchema,
  ClientProjectStatsSchema,
  DocumentListSchema,
  EarningsSchema,
  ErrorSchema,
  ListOrderTypeSchema,
  NotificationSubscriptionSchema,
  OperationStatusSchema,
  PaymentInfoSchema,
  PermissionListSchema,
  PopularLanguagePairsSchema,
  ProfilePictureUploadSchema,
  ProjectListSchema,
  ResponsivityListSchema,
  StatsSchema,
  SuspendUserRequestSchema,
  UserSchema,
  UserGroupListSchema,
  UserUpdateContentSchema,
} from '../components'

export const userIdHandler = new Hono()
  .get(
    '/:userId',
    describeRoute({
      operationId: 'getUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'User summary',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary: 'Get user information, including client or vendor specific info.',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId',
    describeRoute({
      operationId: 'updateUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'User info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', UserUpdateContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/approve',
    describeRoute({
      operationId: 'approveVendorApplication',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description:
            'Vendor application of this user is approved. User is ready to work with us.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:userId/delete-account',
    describeRoute({
      operationId: 'deleteUserAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Delete requester account',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/documents',
    describeRoute({
      description: 'Get a list of your documents',
      operationId: 'getUserDocuments',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DocumentListSchema) } },
          description: 'Document list',
        },
      },
      summary: 'Get a list of your documents',
      tags: ['Document'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'type_filter?':
          "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
        'language_code?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order_by?': "'id' | 'updated_at' | 'created_at' | 'name'",
        'order_type?': ListOrderTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/downgrade-proofreader',
    describeRoute({
      operationId: 'downgradeUserProofreader',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '304': { description: 'Vendor is already a translator' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'VendorNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/earnings',
    describeRoute({
      operationId: 'getUserEarnings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EarningsSchema) } },
          description: 'Earnings for vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary:
        'Returns your vendor earnings. Includes real-time earnings from ongoing projects, and fixed earnings from completed projects. Also includes total earnings and string edits.',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/freeze-account',
    describeRoute({
      operationId: 'freezeUserAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '304': { description: 'Account is already frozen for notifications' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Freeze requester account for project notifications',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/make-proofreader',
    describeRoute({
      operationId: 'makeUserProofreader',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '304': { description: 'Vendor is already a proofreader' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'VendorNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/notifications/subscribe',
    describeRoute({
      operationId: 'subscribeUserNotification',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Saved notification subscription information',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'MissingParameter | Failed to save subscription',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', NotificationSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/notifications/unsubscribe',
    describeRoute({
      operationId: 'unsubscribeUserNotification',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Deleted notification subscription information',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'MissingParameter | Failed to delete subscription',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', NotificationSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/payment',
    describeRoute({
      description:
        'Returns billing and saved credit card information for user, and their corporate account if present & allowed.',
      operationId: 'getUserPaymentInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentInfoSchema) } },
          description:
            'Returns billing and saved card information for user, and their corporate if present.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound UnauthorizedUser',
        },
      },
      summary: "View user's payment and billing info",
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/payment',
    describeRoute({
      description: "Update user's billing and saved credit card information",
      operationId: 'updateUserPaymentInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Update user payment info',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', PaymentInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/permissions',
    describeRoute({
      operationId: 'getUserPermissions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PermissionListSchema) } },
          description: 'List of permission strings',
        },
      },
      summary: 'Returns a list of permissions that this user is authorized for.',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/profile-picture',
    describeRoute({
      operationId: 'uploadUserProfilePicture',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'NoFileUploaded',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', ProfilePictureUploadSchema),
    validator('form', ProfilePictureUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/projects/vendor',
    describeRoute({
      description: 'Get a list of user/vendor projects',
      operationId: 'getVendorProjectsByUserId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectListSchema) } },
          description: 'Vendor project list',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'VendorNotFound - this is not a vendor user account',
        },
      },
      summary: 'Get a list of user/vendor projects',
      tags: ['Project'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'joined?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/reject',
    describeRoute({
      operationId: 'rejectVendorApplication',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Vendor application of this user is rejected.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/resend-email-confirmation',
    describeRoute({
      operationId: 'sendUserEmailConfirmation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(OperationStatusSchema).and(type({ 'status?': "'success'" }))),
            },
          },
          description: 'confirmation email has been sent',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                type(OperationStatusSchema).and(type({ 'status?': "'already_confirmed'" })),
              ),
            },
          },
          description:
            'status is `already_confirmed` when user has already confirmed their email address.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'VendorNotFound - this is not a vendor user account',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary: 'Sends email confirmation email for a user',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/responsivity',
    describeRoute({
      operationId: 'getUserResponsivity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponsivityListSchema) } },
          description: 'Vendor responsivity stats',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'VendorNotFound - this is not a vendor user account',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary: "Returns a user's vendor responsivity stats",
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ 'period?': "'monthly' | 'weekly'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/stats',
    describeRoute({
      operationId: 'getUserStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatsSchema) } },
          description: 'User stats for client and vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary:
        'Returns a user\'s client and vendor statistics. This used to be called "summary" (\\@deprecated).',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/stats/popular-pairs',
    describeRoute({
      operationId: 'getUserPopularPairs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PopularLanguagePairsSchema) } },
          description: "User's most ordered language pairs",
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary: 'Returns the language pairs that the user has ordered most.',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/stats/projects',
    describeRoute({
      operationId: 'getUserProjectStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClientProjectStatsSchema) } },
          description: 'User stats for client and vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary: "Returns a user's project statistics.",
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/suspend',
    describeRoute({
      operationId: 'suspendUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Suspended user account.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', SuspendUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/unfreeze-account',
    describeRoute({
      operationId: 'unfreezeUserAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Successful operation',
        },
        '304': { description: 'Account is already unfrozen for notifications' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Unfreeze requester account for project notifications',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/user-groups',
    describeRoute({
      operationId: 'getThisUserGroups',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserGroupListSchema) } },
          description: 'List of user groups',
        },
      },
      summary: 'Returns a list of user groups that this user belongs to.',
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/user-groups',
    describeRoute({
      operationId: 'updateUserGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserGroupListSchema) } },
          description: 'List of user groups',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'InvalidParameter',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', ActiveWidgetSchema),
    (c) => { throw new Error('Not implemented') },
  )
