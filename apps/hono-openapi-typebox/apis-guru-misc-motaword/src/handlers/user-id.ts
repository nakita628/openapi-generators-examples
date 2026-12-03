import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const userIdHandler = new Hono()
  .get(
    '/:userId',
    describeRoute({
      operationId: 'getUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'User summary',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary: 'Get user information, including client or vendor specific info.',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId',
    describeRoute({
      operationId: 'updateUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'User info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserUpdateContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/approve',
    describeRoute({
      operationId: 'approveVendorApplication',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description:
            'Vendor application of this user is approved. User is ready to work with us.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:userId/delete-account',
    describeRoute({
      operationId: 'deleteUserAccount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Delete requester account',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DocumentListSchema)) },
          },
          description: 'Document list',
        },
      },
      summary: 'Get a list of your documents',
      tags: ['Document'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          recent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
          type_filter: Type.Optional(
            Type.Union(
              [
                Type.Literal('ALL'),
                Type.Literal('TEXT_DOCUMENTS'),
                Type.Literal('PRESENTATIONS'),
                Type.Literal('SPREADSHEETS'),
                Type.Literal('PDFS'),
                Type.Literal('IMAGES'),
                Type.Literal('SUBTITLES'),
                Type.Literal('DESIGNS'),
                Type.Literal('LOCALIZATION'),
                Type.Literal('WEB'),
                Type.Literal('STYLE_GUIDES'),
                Type.Literal('GLOSSARIES'),
              ],
              { default: 'ALL' },
            ),
          ),
          language_code: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('id'),
                Type.Literal('updated_at'),
                Type.Literal('created_at'),
                Type.Literal('name'),
              ],
              { default: 'updated_at' },
            ),
          ),
          order_type: Type.Optional(Type.Intersect([ListOrderTypeSchema], { default: 'desc' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/downgrade-proofreader',
    describeRoute({
      operationId: 'downgradeUserProofreader',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '304': { description: 'Vendor is already a translator' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'VendorNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/earnings',
    describeRoute({
      operationId: 'getUserEarnings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EarningsSchema)) } },
          description: 'Earnings for vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/freeze-account',
    describeRoute({
      operationId: 'freezeUserAccount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '304': { description: 'Account is already frozen for notifications' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Freeze requester account for project notifications',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/make-proofreader',
    describeRoute({
      operationId: 'makeUserProofreader',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '304': { description: 'Vendor is already a proofreader' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'VendorNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/notifications/subscribe',
    describeRoute({
      operationId: 'subscribeUserNotification',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Saved notification subscription information',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'MissingParameter | Failed to save subscription',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NotificationSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/notifications/unsubscribe',
    describeRoute({
      operationId: 'unsubscribeUserNotification',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Deleted notification subscription information',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'MissingParameter | Failed to delete subscription',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NotificationSubscriptionSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentInfoSchema)) },
          },
          description:
            'Returns billing and saved card information for user, and their corporate if present.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound UnauthorizedUser',
        },
      },
      summary: "View user's payment and billing info",
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Update user payment info',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PaymentInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/permissions',
    describeRoute({
      operationId: 'getUserPermissions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PermissionListSchema)) },
          },
          description: 'List of permission strings',
        },
      },
      summary: 'Returns a list of permissions that this user is authorized for.',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/profile-picture',
    describeRoute({
      operationId: 'uploadUserProfilePicture',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'NoFileUploaded',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProfilePictureUploadSchema)),
    validator('form', toStandardSchemaV1(ProfilePictureUploadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/projects/vendor',
    describeRoute({
      description: 'Get a list of user/vendor projects',
      operationId: 'getVendorProjectsByUserId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectListSchema)) },
          },
          description: 'Vendor project list',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'VendorNotFound - this is not a vendor user account',
        },
      },
      summary: 'Get a list of user/vendor projects',
      tags: ['Project'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          joined: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          completed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/reject',
    describeRoute({
      operationId: 'rejectVendorApplication',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Vendor application of this user is rejected.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    OperationStatusSchema,
                    Type.Object({
                      status: Type.Optional(Type.Literal('success', { default: 'success' })),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'confirmation email has been sent',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    OperationStatusSchema,
                    Type.Object({
                      status: Type.Optional(
                        Type.Literal('already_confirmed', { default: 'already_confirmed' }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description:
            'status is `already_confirmed` when user has already confirmed their email address.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'VendorNotFound - this is not a vendor user account',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary: 'Sends email confirmation email for a user',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/responsivity',
    describeRoute({
      operationId: 'getUserResponsivity',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponsivityListSchema)) },
          },
          description: 'Vendor responsivity stats',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'VendorNotFound - this is not a vendor user account',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary: "Returns a user's vendor responsivity stats",
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Optional(
            Type.Union([Type.Literal('monthly'), Type.Literal('weekly')], { default: 'monthly' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/stats',
    describeRoute({
      operationId: 'getUserStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatsSchema)) } },
          description: 'User stats for client and vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/stats/popular-pairs',
    describeRoute({
      operationId: 'getUserPopularPairs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PopularLanguagePairsSchema)),
            },
          },
          description: "User's most ordered language pairs",
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary: 'Returns the language pairs that the user has ordered most.',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/stats/projects',
    describeRoute({
      operationId: 'getUserProjectStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientProjectStatsSchema)) },
          },
          description: 'User stats for client and vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      summary: "Returns a user's project statistics.",
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/suspend',
    describeRoute({
      operationId: 'suspendUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Suspended user account.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SuspendUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/unfreeze-account',
    describeRoute({
      operationId: 'unfreezeUserAccount',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '304': { description: 'Account is already unfrozen for notifications' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Unfreeze requester account for project notifications',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:userId/user-groups',
    describeRoute({
      operationId: 'getThisUserGroups',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserGroupListSchema)) },
          },
          description: 'List of user groups',
        },
      },
      summary: 'Returns a list of user groups that this user belongs to.',
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:userId/user-groups',
    describeRoute({
      operationId: 'updateUserGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserGroupListSchema)) },
          },
          description: 'List of user groups',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'InvalidParameter',
        },
      },
      security: [{ mwoAuth: ['privileged'] }],
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ActiveWidgetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
