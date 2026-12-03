import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  AgentFirstNameSchema,
  AgentLastNameSchema,
  EmailSchema,
  PhoneNumberSchema,
  PhoneTypeSchema,
  AutoAcceptSchema,
  AfterContactWorkTimeLimitSchema,
  SecurityProfileIdSchema,
} from '../components'

export const usersHandler = new Hono()
  .put(
    '/users/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Username: Type.String({
          minLength: 1,
          maxLength: 100,
          description:
            'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
        }),
        Password: Type.Optional(
          Type.String({
            pattern: '/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d\\S]{8,64}$/',
            description:
              'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
          }),
        ),
        IdentityInfo: Type.Optional(
          Type.Object(
            {
              FirstName: Type.Optional(
                Type.Intersect([
                  AgentFirstNameSchema,
                  Type.Any({
                    description:
                      'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
                  }),
                ]),
              ),
              LastName: Type.Optional(
                Type.Intersect([
                  AgentLastNameSchema,
                  Type.Any({
                    description:
                      'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
                  }),
                ]),
              ),
              Email: Type.Optional(
                Type.Intersect([
                  EmailSchema,
                  Type.Any({
                    description:
                      'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
                  }),
                ]),
              ),
              SecondaryEmail: Type.Optional(
                Type.Intersect([
                  EmailSchema,
                  Type.Any({
                    description:
                      "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
                  }),
                ]),
              ),
              Mobile: Type.Optional(
                Type.Intersect([
                  PhoneNumberSchema,
                  Type.Any({ description: "The user's mobile number." }),
                ]),
              ),
            },
            { description: 'Contains information about the identity of a user.' },
          ),
        ),
        PhoneConfig: Type.Object(
          {
            PhoneType: Type.Optional(
              Type.Intersect([PhoneTypeSchema, Type.Any({ description: 'The phone type.' })]),
            ),
            AutoAccept: Type.Optional(
              Type.Intersect([
                AutoAcceptSchema,
                Type.Any({ description: 'The Auto accept setting.' }),
              ]),
            ),
            AfterContactWorkTimeLimit: Type.Optional(
              Type.Intersect([
                AfterContactWorkTimeLimitSchema,
                Type.Any({
                  description:
                    '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
                }),
              ]),
            ),
            DeskPhoneNumber: Type.Optional(
              Type.Intersect([
                PhoneNumberSchema,
                Type.Any({ description: "The phone number for the user's desk phone." }),
              ]),
            ),
          },
          {
            description: 'Contains information about the phone configuration settings for a user.',
          },
        ),
        DirectoryUserId: Type.Optional(
          Type.String({
            description:
              '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
          }),
        ),
        SecurityProfileIds: Type.Array(SecurityProfileIdSchema, {
          minItems: 1,
          maxItems: 10,
          description: 'The identifier of the security profile for the user.',
        }),
        RoutingProfileId: Type.String({
          description: 'The identifier of the routing profile for the user.',
        }),
        HierarchyGroupId: Type.Optional(
          Type.String({ description: 'The identifier of the hierarchy group for the user.' }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:InstanceId/:UserId',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String(),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:InstanceId/:UserId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        UserId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/contact',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String(),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ContactId: Type.String({
          minLength: 1,
          maxLength: 256,
          description: 'The identifier of the contact.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:InstanceId/:UserId/status',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String(),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        AgentStatusId: Type.String({ description: 'The identifier of the agent status.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/hierarchy',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String(),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        HierarchyGroupId: Type.Optional(
          Type.String({ description: 'The identifier of the hierarchy group.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/identity-info',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String(),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        IdentityInfo: Type.Object(
          {
            FirstName: Type.Optional(
              Type.Intersect([
                AgentFirstNameSchema,
                Type.Any({
                  description:
                    'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
                }),
              ]),
            ),
            LastName: Type.Optional(
              Type.Intersect([
                AgentLastNameSchema,
                Type.Any({
                  description:
                    'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
                }),
              ]),
            ),
            Email: Type.Optional(
              Type.Intersect([
                EmailSchema,
                Type.Any({
                  description:
                    'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
                }),
              ]),
            ),
            SecondaryEmail: Type.Optional(
              Type.Intersect([
                EmailSchema,
                Type.Any({
                  description:
                    "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
                }),
              ]),
            ),
            Mobile: Type.Optional(
              Type.Intersect([
                PhoneNumberSchema,
                Type.Any({ description: "The user's mobile number." }),
              ]),
            ),
          },
          { description: 'Contains information about the identity of a user.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/phone-config',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String(),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        PhoneConfig: Type.Object(
          {
            PhoneType: Type.Optional(
              Type.Intersect([PhoneTypeSchema, Type.Any({ description: 'The phone type.' })]),
            ),
            AutoAccept: Type.Optional(
              Type.Intersect([
                AutoAcceptSchema,
                Type.Any({ description: 'The Auto accept setting.' }),
              ]),
            ),
            AfterContactWorkTimeLimit: Type.Optional(
              Type.Intersect([
                AfterContactWorkTimeLimitSchema,
                Type.Any({
                  description:
                    '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
                }),
              ]),
            ),
            DeskPhoneNumber: Type.Optional(
              Type.Intersect([
                PhoneNumberSchema,
                Type.Any({ description: "The phone number for the user's desk phone." }),
              ]),
            ),
          },
          {
            description: 'Contains information about the phone configuration settings for a user.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/routing-profile',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String(),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        RoutingProfileId: Type.String({
          description: 'The identifier of the routing profile for the user.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/security-profiles',
    tbValidator(
      'param',
      Type.Object({
        UserId: Type.String(),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SecurityProfileIds: Type.Array(SecurityProfileIdSchema, {
          minItems: 1,
          maxItems: 10,
          description: 'The identifiers of the security profiles for the user.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
