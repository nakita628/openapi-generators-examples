import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PutIdentityPolicyResponseSchema, InvalidPolicyExceptionSchema } from '../components'

export const actionPutIdentityPolicyHandler = new Hono()
  .get(
    '/#Action=PutIdentityPolicy',
    describeRoute({
      operationId: 'GET_PutIdentityPolicy',
      description:
        '<p>Adds or updates a sending authorization policy for the specified identity (an email address or a domain).</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PutIdentityPolicyResponseSchema) } },
        },
        '480': {
          description: 'InvalidPolicyException',
          content: { 'text/xml': { schema: resolver(InvalidPolicyExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Identity: v.string(),
        PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        Policy: v.pipe(v.string(), v.minCodePoints(1)),
        Action: v.literal('PutIdentityPolicy'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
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
    '/#Action=PutIdentityPolicy',
    describeRoute({
      operationId: 'POST_PutIdentityPolicy',
      description:
        '<p>Adds or updates a sending authorization policy for the specified identity (an email address or a domain).</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PutIdentityPolicyResponseSchema) } },
        },
        '480': {
          description: 'InvalidPolicyException',
          content: { 'text/xml': { schema: resolver(InvalidPolicyExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('PutIdentityPolicy'), Version: v.literal('2010-12-01') }),
    ),
    validator(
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
