import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ThrottledExceptionSchema,
  InvalidPolicyRevisionIdExceptionSchema,
  PutResourcePolicyResultSchema,
  MalformedPolicyDocumentExceptionSchema,
  LockoutPreventionExceptionSchema,
  PolicySizeLimitExceededExceptionSchema,
  PolicyCountLimitExceededExceptionSchema,
} from '../components'

export const putResourcePolicyHandler = new Hono().post(
  '/PutResourcePolicy',
  describeRoute({
    operationId: 'PutResourcePolicy',
    description:
      ' Sets the resource policy to grant one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy will be associated with a specific Amazon Web Services account. Each Amazon Web Services account can have a maximum of 5 resource policies, and each policy name must be unique within that account. The maximum size of each resource policy is 5KB. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutResourcePolicyResultSchema) } },
      },
      '480': {
        description: 'MalformedPolicyDocumentException',
        content: {
          'application/json': { schema: resolver(MalformedPolicyDocumentExceptionSchema) },
        },
      },
      '481': {
        description: 'LockoutPreventionException',
        content: { 'application/json': { schema: resolver(LockoutPreventionExceptionSchema) } },
      },
      '482': {
        description: 'InvalidPolicyRevisionIdException',
        content: {
          'application/json': { schema: resolver(InvalidPolicyRevisionIdExceptionSchema) },
        },
      },
      '483': {
        description: 'PolicySizeLimitExceededException',
        content: {
          'application/json': { schema: resolver(PolicySizeLimitExceededExceptionSchema) },
        },
      },
      '484': {
        description: 'PolicyCountLimitExceededException',
        content: {
          'application/json': { schema: resolver(PolicyCountLimitExceededExceptionSchema) },
        },
      },
      '485': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      PolicyName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128)
        .meta({
          description:
            'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
        }),
      PolicyDocument: z
        .string()
        .meta({ description: 'The resource policy document, which can be up to 5kb in size.' }),
      PolicyRevisionId: z
        .string()
        .meta({
          description:
            '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
        })
        .exactOptional(),
      BypassPolicyLockoutCheck: z
        .boolean()
        .meta({
          description:
            '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
