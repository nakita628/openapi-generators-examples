import { t, type UnwrapSchema } from 'elysia'
import {
  AfterContactWorkTimeLimitSchema,
  AgentFirstNameSchema,
  AgentLastNameSchema,
  AutoAcceptSchema,
  EmailSchema,
  PhoneNumberSchema,
  PhoneTypeSchema,
  SecurityProfileIdSchema,
  TagValueSchema,
} from '../../components/schemas'

export const UsersModel = {
  CreateUserParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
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
    Username: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
    }),
    Password: t.Optional(
      t.String({
        pattern: '/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d\\S]{8,64}$/',
        description:
          'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
      }),
    ),
    IdentityInfo: t.Optional(
      t.Object(
        {
          FirstName: t.Optional(t.Intersect([AgentFirstNameSchema, t.Unknown()])),
          LastName: t.Optional(t.Intersect([AgentLastNameSchema, t.Unknown()])),
          Email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
          SecondaryEmail: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
          Mobile: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
        },
        { description: 'Contains information about the identity of a user.' },
      ),
    ),
    PhoneConfig: t.Object(
      {
        PhoneType: t.Optional(t.Intersect([PhoneTypeSchema, t.Unknown()])),
        AutoAccept: t.Optional(t.Intersect([AutoAcceptSchema, t.Unknown()])),
        AfterContactWorkTimeLimit: t.Optional(
          t.Intersect([AfterContactWorkTimeLimitSchema, t.Unknown()]),
        ),
        DeskPhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
      },
      { description: 'Contains information about the phone configuration settings for a user.' },
    ),
    DirectoryUserId: t.Optional(
      t.String({
        description:
          '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
      }),
    ),
    SecurityProfileIds: t.Array(SecurityProfileIdSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'The identifier of the security profile for the user.',
    }),
    RoutingProfileId: t.String({
      description: 'The identifier of the routing profile for the user.',
    }),
    HierarchyGroupId: t.Optional(
      t.String({ description: 'The identifier of the hierarchy group for the user.' }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
  }),
  DescribeUserParams: t.Object({
    UserId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  DescribeUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteUserParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    UserId: t.String(),
  }),
  DeleteUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DismissUserContactParams: t.Object({
    UserId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  DismissUserContactHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DismissUserContactBody: t.Object({
    ContactId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'The identifier of the contact.',
    }),
  }),
  PutUserStatusParams: t.Object({
    UserId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  PutUserStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutUserStatusBody: t.Object({
    AgentStatusId: t.String({ description: 'The identifier of the agent status.' }),
  }),
  UpdateUserHierarchyParams: t.Object({
    UserId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  UpdateUserHierarchyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserHierarchyBody: t.Object({
    HierarchyGroupId: t.Optional(
      t.String({ description: 'The identifier of the hierarchy group.' }),
    ),
  }),
  UpdateUserIdentityInfoParams: t.Object({
    UserId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  UpdateUserIdentityInfoHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserIdentityInfoBody: t.Object({
    IdentityInfo: t.Object(
      {
        FirstName: t.Optional(t.Intersect([AgentFirstNameSchema, t.Unknown()])),
        LastName: t.Optional(t.Intersect([AgentLastNameSchema, t.Unknown()])),
        Email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
        SecondaryEmail: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
        Mobile: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
      },
      { description: 'Contains information about the identity of a user.' },
    ),
  }),
  UpdateUserPhoneConfigParams: t.Object({
    UserId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  UpdateUserPhoneConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserPhoneConfigBody: t.Object({
    PhoneConfig: t.Object(
      {
        PhoneType: t.Optional(t.Intersect([PhoneTypeSchema, t.Unknown()])),
        AutoAccept: t.Optional(t.Intersect([AutoAcceptSchema, t.Unknown()])),
        AfterContactWorkTimeLimit: t.Optional(
          t.Intersect([AfterContactWorkTimeLimitSchema, t.Unknown()]),
        ),
        DeskPhoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
      },
      { description: 'Contains information about the phone configuration settings for a user.' },
    ),
  }),
  UpdateUserRoutingProfileParams: t.Object({
    UserId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  UpdateUserRoutingProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserRoutingProfileBody: t.Object({
    RoutingProfileId: t.String({
      description: 'The identifier of the routing profile for the user.',
    }),
  }),
  UpdateUserSecurityProfilesParams: t.Object({
    UserId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  UpdateUserSecurityProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateUserSecurityProfilesBody: t.Object({
    SecurityProfileIds: t.Array(SecurityProfileIdSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'The identifiers of the security profiles for the user.',
    }),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
