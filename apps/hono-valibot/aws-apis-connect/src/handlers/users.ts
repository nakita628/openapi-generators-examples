import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Username: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
          ),
        ),
        Password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\S]{8,64}$\//)),
            v.description(
              'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
            ),
          ),
        ),
        IdentityInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FirstName: v.intersect([
                  AgentFirstNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
                    ),
                  ),
                ]),
                LastName: v.intersect([
                  AgentLastNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
                    ),
                  ),
                ]),
                Email: v.intersect([
                  EmailSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
                    ),
                  ),
                ]),
                SecondaryEmail: v.intersect([
                  EmailSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
                    ),
                  ),
                ]),
                Mobile: v.intersect([
                  PhoneNumberSchema,
                  v.pipe(v.any(), v.description("The user's mobile number.")),
                ]),
              }),
            ),
            v.description('Contains information about the identity of a user.'),
          ),
        ),
        PhoneConfig: v.pipe(
          v.partial(
            v.object({
              PhoneType: v.intersect([
                PhoneTypeSchema,
                v.pipe(v.any(), v.description('The phone type.')),
              ]),
              AutoAccept: v.intersect([
                AutoAcceptSchema,
                v.pipe(v.any(), v.description('The Auto accept setting.')),
              ]),
              AfterContactWorkTimeLimit: v.intersect([
                AfterContactWorkTimeLimitSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
                  ),
                ),
              ]),
              DeskPhoneNumber: v.intersect([
                PhoneNumberSchema,
                v.pipe(v.any(), v.description("The phone number for the user's desk phone.")),
              ]),
            }),
          ),
          v.description('Contains information about the phone configuration settings for a user.'),
        ),
        DirectoryUserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
            ),
          ),
        ),
        SecurityProfileIds: v.pipe(
          v.pipe(v.array(SecurityProfileIdSchema), v.minLength(1), v.maxLength(10)),
          v.description('The identifier of the security profile for the user.'),
        ),
        RoutingProfileId: v.pipe(
          v.string(),
          v.description('The identifier of the routing profile for the user.'),
        ),
        HierarchyGroupId: v.optional(
          v.pipe(v.string(), v.description('The identifier of the hierarchy group for the user.')),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:InstanceId/:UserId',
    sValidator(
      'param',
      v.object({
        UserId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:InstanceId/:UserId',
    sValidator(
      'param',
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        UserId: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/contact',
    sValidator(
      'param',
      v.object({
        UserId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ContactId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The identifier of the contact.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:InstanceId/:UserId/status',
    sValidator(
      'param',
      v.object({
        UserId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        AgentStatusId: v.pipe(v.string(), v.description('The identifier of the agent status.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/hierarchy',
    sValidator(
      'param',
      v.object({
        UserId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          HierarchyGroupId: v.pipe(
            v.string(),
            v.description('The identifier of the hierarchy group.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/identity-info',
    sValidator(
      'param',
      v.object({
        UserId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        IdentityInfo: v.pipe(
          v.partial(
            v.object({
              FirstName: v.intersect([
                AgentFirstNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
                  ),
                ),
              ]),
              LastName: v.intersect([
                AgentLastNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
                  ),
                ),
              ]),
              Email: v.intersect([
                EmailSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
                  ),
                ),
              ]),
              SecondaryEmail: v.intersect([
                EmailSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
                  ),
                ),
              ]),
              Mobile: v.intersect([
                PhoneNumberSchema,
                v.pipe(v.any(), v.description("The user's mobile number.")),
              ]),
            }),
          ),
          v.description('Contains information about the identity of a user.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/phone-config',
    sValidator(
      'param',
      v.object({
        UserId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        PhoneConfig: v.pipe(
          v.partial(
            v.object({
              PhoneType: v.intersect([
                PhoneTypeSchema,
                v.pipe(v.any(), v.description('The phone type.')),
              ]),
              AutoAccept: v.intersect([
                AutoAcceptSchema,
                v.pipe(v.any(), v.description('The Auto accept setting.')),
              ]),
              AfterContactWorkTimeLimit: v.intersect([
                AfterContactWorkTimeLimitSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
                  ),
                ),
              ]),
              DeskPhoneNumber: v.intersect([
                PhoneNumberSchema,
                v.pipe(v.any(), v.description("The phone number for the user's desk phone.")),
              ]),
            }),
          ),
          v.description('Contains information about the phone configuration settings for a user.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/routing-profile',
    sValidator(
      'param',
      v.object({
        UserId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        RoutingProfileId: v.pipe(
          v.string(),
          v.description('The identifier of the routing profile for the user.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:InstanceId/:UserId/security-profiles',
    sValidator(
      'param',
      v.object({
        UserId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        SecurityProfileIds: v.pipe(
          v.pipe(v.array(SecurityProfileIdSchema), v.minLength(1), v.maxLength(10)),
          v.description('The identifiers of the security profiles for the user.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
