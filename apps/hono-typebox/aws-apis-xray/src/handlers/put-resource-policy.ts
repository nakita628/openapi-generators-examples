import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const putResourcePolicyHandler = new Hono().post(
  '/PutResourcePolicy',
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
      PolicyName: Type.String({
        pattern: '[\\w+=,.@-]+',
        minLength: 1,
        maxLength: 128,
        description:
          'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
      }),
      PolicyDocument: Type.String({
        description: 'The resource policy document, which can be up to 5kb in size.',
      }),
      PolicyRevisionId: Type.Optional(
        Type.String({
          description:
            '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
        }),
      ),
      BypassPolicyLockoutCheck: Type.Optional(
        Type.Boolean({
          description:
            '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
