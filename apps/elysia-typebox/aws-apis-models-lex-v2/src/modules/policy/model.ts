import { t, type UnwrapSchema } from 'elysia'
import {
  ConditionKeyValueMapSchema,
  OperationSchema,
  PrincipalSchema,
} from '../../components/schemas'

export const PolicyModel = {
  DescribeResourcePolicyParams: t.Object({
    resourceArn: t.String({ minLength: 1, maxLength: 1011 }),
  }),
  DescribeResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourcePolicyParams: t.Object({
    resourceArn: t.String({ minLength: 1, maxLength: 1011 }),
  }),
  UpdateResourcePolicyQuery: t.Object({
    expectedRevisionId: t.Optional(t.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 })),
  }),
  UpdateResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateResourcePolicyBody: t.Object({
    policy: t.String({
      minLength: 2,
      description:
        '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
    }),
  }),
  CreateResourcePolicyParams: t.Object({
    resourceArn: t.String({ minLength: 1, maxLength: 1011 }),
  }),
  CreateResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateResourcePolicyBody: t.Object({
    policy: t.String({
      minLength: 2,
      description:
        '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
    }),
  }),
  DeleteResourcePolicyParams: t.Object({
    resourceArn: t.String({ minLength: 1, maxLength: 1011 }),
  }),
  DeleteResourcePolicyQuery: t.Object({
    expectedRevisionId: t.Optional(t.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 })),
  }),
  DeleteResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateResourcePolicyStatementParams: t.Object({
    resourceArn: t.String({ minLength: 1, maxLength: 1011 }),
  }),
  CreateResourcePolicyStatementQuery: t.Object({
    expectedRevisionId: t.Optional(t.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 })),
  }),
  CreateResourcePolicyStatementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateResourcePolicyStatementBody: t.Object({
    statementId: t.String({
      pattern: '^([0-9a-zA-Z][_-]?)+$',
      minLength: 1,
      maxLength: 100,
      description:
        'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
    }),
    effect: t.UnionEnum(['Allow', 'Deny'], {
      description: 'Determines whether the statement allows or denies access to the resource.',
      default: undefined,
    }),
    principal: t.Array(PrincipalSchema, {
      description:
        'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
    }),
    action: t.Array(OperationSchema, {
      description:
        'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
    }),
    condition: t.Optional(
      t.Record(t.String(), ConditionKeyValueMapSchema, {
        minProperties: 0,
        maxProperties: 10,
        description:
          '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
      }),
    ),
  }),
  DeleteResourcePolicyStatementParams: t.Object({
    resourceArn: t.String({ minLength: 1, maxLength: 1011 }),
    statementId: t.String({ pattern: '^([0-9a-zA-Z][_-]?)+$', minLength: 1, maxLength: 100 }),
  }),
  DeleteResourcePolicyStatementQuery: t.Object({
    expectedRevisionId: t.Optional(t.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 })),
  }),
  DeleteResourcePolicyStatementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PolicyModel = { [k in keyof typeof PolicyModel]: UnwrapSchema<(typeof PolicyModel)[k]> }
