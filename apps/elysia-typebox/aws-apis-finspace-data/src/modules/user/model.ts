import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  CreateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateUserBody: t.Object({
    emailAddress: t.String({
      pattern: '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,4}',
      minLength: 4,
      maxLength: 320,
      description:
        "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
    }),
    type: t.UnionEnum(['SUPER_USER', 'APP_USER'], {
      description:
        '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
      default: undefined,
    }),
    firstName: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 50,
        description: 'The first name of the user that you want to register.',
      }),
    ),
    lastName: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 50,
        description: 'The last name of the user that you want to register.',
      }),
    ),
    ApiAccess: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        default: undefined,
      }),
    ),
    apiAccessPrincipalArn: t.Optional(
      t.String({
        pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
        minLength: 20,
        maxLength: 2048,
        description:
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
      }),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
  DisableUserParams: t.Object({
    userId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  DisableUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisableUserBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
  EnableUserParams: t.Object({
    userId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  EnableUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  EnableUserBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
  GetUserParams: t.Object({
    userId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  GetUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserParams: t.Object({
    userId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  UpdateUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserBody: t.Object({
    type: t.Optional(
      t.UnionEnum(['SUPER_USER', 'APP_USER'], {
        description:
          '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
        default: undefined,
      }),
    ),
    firstName: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 50,
        description: 'The first name of the user.',
      }),
    ),
    lastName: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 50,
        description: 'The last name of the user.',
      }),
    ),
    apiAccess: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
        default: undefined,
      }),
    ),
    apiAccessPrincipalArn: t.Optional(
      t.String({
        pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
        minLength: 20,
        maxLength: 2048,
        description:
          'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
      }),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
  ListPermissionGroupsByUserParams: t.Object({
    userId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  ListPermissionGroupsByUserQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Integer({ minimum: 1, maximum: 100 }),
  }),
  ListPermissionGroupsByUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ResetUserPasswordParams: t.Object({
    userId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  ResetUserPasswordHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ResetUserPasswordBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
