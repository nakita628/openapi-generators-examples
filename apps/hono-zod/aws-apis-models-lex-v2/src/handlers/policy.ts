import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PrincipalSchema, OperationSchema, ConditionKeyValueMapSchema } from '../components'

export const policyHandler = new Hono()
  .get(
    '/policy/:resourceArn/',
    sValidator('param', z.object({ resourceArn: z.string().min(1).max(1011) })),
    sValidator(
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
  .put(
    '/policy/:resourceArn/',
    sValidator('param', z.object({ resourceArn: z.string().min(1).max(1011) })),
    sValidator(
      'query',
      z.object({
        expectedRevisionId: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5)
          .exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        policy: z
          .string()
          .min(2)
          .meta({
            description:
              '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policy/:resourceArn/',
    sValidator('param', z.object({ resourceArn: z.string().min(1).max(1011) })),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        policy: z
          .string()
          .min(2)
          .meta({
            description:
              '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policy/:resourceArn/',
    sValidator('param', z.object({ resourceArn: z.string().min(1).max(1011) })),
    sValidator(
      'query',
      z.object({
        expectedRevisionId: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5)
          .exactOptional(),
      }),
    ),
    sValidator(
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
    '/policy/:resourceArn/statements/',
    sValidator('param', z.object({ resourceArn: z.string().min(1).max(1011) })),
    sValidator(
      'query',
      z.object({
        expectedRevisionId: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5)
          .exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      z.object({
        statementId: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
          }),
        effect: z
          .enum(['Allow', 'Deny'])
          .meta({
            description:
              'Determines whether the statement allows or denies access to the resource.',
          }),
        principal: z
          .array(PrincipalSchema)
          .meta({
            description:
              'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
          }),
        action: z
          .array(OperationSchema)
          .meta({
            description:
              'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
          }),
        condition: z
          .record(z.string(), ConditionKeyValueMapSchema)
          .meta({
            description:
              '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policy/:resourceArn/statements/:statementId/',
    sValidator(
      'param',
      z.object({
        resourceArn: z.string().min(1).max(1011),
        statementId: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expectedRevisionId: z
          .string()
          .regex(/^[0-9]+$/)
          .min(1)
          .max(5)
          .exactOptional(),
      }),
    ),
    sValidator(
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
