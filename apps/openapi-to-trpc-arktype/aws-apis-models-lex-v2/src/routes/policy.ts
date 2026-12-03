import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConditionKeyValueMapSchema,
  CreateResourcePolicyResponseSchema,
  CreateResourcePolicyStatementResponseSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteResourcePolicyStatementResponseSchema,
  DescribeResourcePolicyResponseSchema,
  OperationSchema,
  PrincipalSchema,
  UpdateResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const policyRouter = t.router({
  getPolicyResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      }),
    )
    .output(DescribeResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPolicyResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        'expectedRevisionId?': type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        policy: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .describe(
            '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
          ),
      }),
    )
    .output(UpdateResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolicyResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        policy: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .describe(
            '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
          ),
      }),
    )
    .output(CreateResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePolicyResourceArn: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        'expectedRevisionId?': type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolicyResourceArnStatements: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        'expectedRevisionId?': type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
        statementId: type('string')
          .and(/^([0-9a-zA-Z][_-]?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
          ),
        effect: type("'Allow' | 'Deny'").describe(
          'Determines whether the statement allows or denies access to the resource.',
        ),
        principal: type(PrincipalSchema)
          .array()
          .describe(
            'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
          ),
        action: type(OperationSchema)
          .array()
          .describe(
            'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
          ),
        'condition?': type({ '[string]': ConditionKeyValueMapSchema }).describe(
          '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
        ),
      }),
    )
    .output(CreateResourcePolicyStatementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePolicyResourceArnStatementsStatementId: t.procedure
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        statementId: type('string')
          .and(/^([0-9a-zA-Z][_-]?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'expectedRevisionId?': type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
      }),
    )
    .output(DeleteResourcePolicyStatementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
