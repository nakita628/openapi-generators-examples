import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NoSuchEntityExceptionSchema,
  ServiceFailureExceptionSchema,
  ListUserPoliciesResponseSchema,
} from '../components'

export const actionListUserPoliciesHandler = new Hono()
  .get(
    '/#Action=ListUserPolicies',
    describeRoute({
      operationId: 'GET_ListUserPolicies',
      description:
        '<p>Lists the names of the inline policies embedded in the specified IAM user.</p> <p>An IAM user can also have managed policies attached to it. To list the managed policies that are attached to a user, use <a>ListAttachedUserPolicies</a>. For more information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. If there are no inline policies embedded with the specified user, the operation returns an empty list.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListUserPoliciesResponseSchema) } },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '481': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        MaxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        Action: z.literal('ListUserPolicies'),
        Version: z.literal('2010-05-08'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListUserPolicies',
    describeRoute({
      operationId: 'POST_ListUserPolicies',
      description:
        '<p>Lists the names of the inline policies embedded in the specified IAM user.</p> <p>An IAM user can also have managed policies attached to it. To list the managed policies that are attached to a user, use <a>ListAttachedUserPolicies</a>. For more information about policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p> <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters. If there are no inline policies embedded with the specified user, the operation returns an empty list.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListUserPoliciesResponseSchema) } },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '481': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('ListUserPolicies'),
        Version: z.literal('2010-05-08'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
