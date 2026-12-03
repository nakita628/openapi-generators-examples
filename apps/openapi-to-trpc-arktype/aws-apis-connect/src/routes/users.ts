import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AfterContactWorkTimeLimitSchema,
  AgentFirstNameSchema,
  AgentLastNameSchema,
  AutoAcceptSchema,
  CreateUserResponseSchema,
  DescribeUserResponseSchema,
  DismissUserContactResponseSchema,
  EmailSchema,
  PhoneNumberSchema,
  PhoneTypeSchema,
  PutUserStatusResponseSchema,
  SecurityProfileIdSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
          ),
        'Password?': type('string')
          .and(/\/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\S]{8,64}$\//)
          .describe(
            'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
          ),
        'IdentityInfo?': type({
          'FirstName?': type(AgentFirstNameSchema).and(
            type('unknown').describe(
              'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
            ),
          ),
          'LastName?': type(AgentLastNameSchema).and(
            type('unknown').describe(
              'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
            ),
          ),
          'Email?': type(EmailSchema).and(
            type('unknown').describe(
              'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
            ),
          ),
          'SecondaryEmail?': type(EmailSchema).and(
            type('unknown').describe(
              "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
            ),
          ),
          'Mobile?': type(PhoneNumberSchema).and(
            type('unknown').describe("The user's mobile number."),
          ),
        }).describe('Contains information about the identity of a user.'),
        PhoneConfig: type({
          'PhoneType?': type(PhoneTypeSchema).and(type('unknown').describe('The phone type.')),
          'AutoAccept?': type(AutoAcceptSchema).and(
            type('unknown').describe('The Auto accept setting.'),
          ),
          'AfterContactWorkTimeLimit?': type(AfterContactWorkTimeLimitSchema).and(
            type('unknown').describe(
              '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
            ),
          ),
          'DeskPhoneNumber?': type(PhoneNumberSchema).and(
            type('unknown').describe("The phone number for the user's desk phone."),
          ),
        }).describe('Contains information about the phone configuration settings for a user.'),
        'DirectoryUserId?': type('string').describe(
          '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
        ),
        SecurityProfileIds: type(type(SecurityProfileIdSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The identifier of the security profile for the user.'),
        RoutingProfileId: type('string').describe(
          'The identifier of the routing profile for the user.',
        ),
        'HierarchyGroupId?': type('string').describe(
          'The identifier of the hierarchy group for the user.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      }),
    )
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersInstanceIdUserId: t.procedure
    .input(
      type({
        UserId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DescribeUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersInstanceIdUserId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        UserId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdContact: t.procedure
    .input(
      type({
        UserId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ContactId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The identifier of the contact.'),
      }),
    )
    .output(DismissUserContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersInstanceIdUserIdStatus: t.procedure
    .input(
      type({
        UserId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        AgentStatusId: type('string').describe('The identifier of the agent status.'),
      }),
    )
    .output(PutUserStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdHierarchy: t.procedure
    .input(
      type({
        UserId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'HierarchyGroupId?': type('string').describe('The identifier of the hierarchy group.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdIdentityInfo: t.procedure
    .input(
      type({
        UserId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        IdentityInfo: type({
          'FirstName?': type(AgentFirstNameSchema).and(
            type('unknown').describe(
              'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
            ),
          ),
          'LastName?': type(AgentLastNameSchema).and(
            type('unknown').describe(
              'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
            ),
          ),
          'Email?': type(EmailSchema).and(
            type('unknown').describe(
              'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
            ),
          ),
          'SecondaryEmail?': type(EmailSchema).and(
            type('unknown').describe(
              "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
            ),
          ),
          'Mobile?': type(PhoneNumberSchema).and(
            type('unknown').describe("The user's mobile number."),
          ),
        }).describe('Contains information about the identity of a user.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdPhoneConfig: t.procedure
    .input(
      type({
        UserId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        PhoneConfig: type({
          'PhoneType?': type(PhoneTypeSchema).and(type('unknown').describe('The phone type.')),
          'AutoAccept?': type(AutoAcceptSchema).and(
            type('unknown').describe('The Auto accept setting.'),
          ),
          'AfterContactWorkTimeLimit?': type(AfterContactWorkTimeLimitSchema).and(
            type('unknown').describe(
              '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
            ),
          ),
          'DeskPhoneNumber?': type(PhoneNumberSchema).and(
            type('unknown').describe("The phone number for the user's desk phone."),
          ),
        }).describe('Contains information about the phone configuration settings for a user.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdRoutingProfile: t.procedure
    .input(
      type({
        UserId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        RoutingProfileId: type('string').describe(
          'The identifier of the routing profile for the user.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersInstanceIdUserIdSecurityProfiles: t.procedure
    .input(
      type({
        UserId: 'string',
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        SecurityProfileIds: type(type(SecurityProfileIdSchema).array())
          .and(type('1 <= unknown[] <= 10'))
          .describe('The identifiers of the security profiles for the user.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
