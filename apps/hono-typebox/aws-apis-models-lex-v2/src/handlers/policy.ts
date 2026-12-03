import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PrincipalSchema, OperationSchema, ConditionKeyValueMapSchema } from '../components'

export const policyHandler = new Hono()
  .get(
    '/policy/:resourceArn/',
    tbValidator(
      'param',
      Type.Object({ resourceArn: Type.String({ minLength: 1, maxLength: 1011 }) }),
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
  .put(
    '/policy/:resourceArn/',
    tbValidator(
      'param',
      Type.Object({ resourceArn: Type.String({ minLength: 1, maxLength: 1011 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expectedRevisionId: Type.Optional(
          Type.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 }),
        ),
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
        policy: Type.String({
          minLength: 2,
          description:
            '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policy/:resourceArn/',
    tbValidator(
      'param',
      Type.Object({ resourceArn: Type.String({ minLength: 1, maxLength: 1011 }) }),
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
        policy: Type.String({
          minLength: 2,
          description:
            '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policy/:resourceArn/',
    tbValidator(
      'param',
      Type.Object({ resourceArn: Type.String({ minLength: 1, maxLength: 1011 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expectedRevisionId: Type.Optional(
          Type.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 }),
        ),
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
    '/policy/:resourceArn/statements/',
    tbValidator(
      'param',
      Type.Object({ resourceArn: Type.String({ minLength: 1, maxLength: 1011 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expectedRevisionId: Type.Optional(
          Type.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 }),
        ),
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
        statementId: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
          description:
            'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
        }),
        effect: Type.Union([Type.Literal('Allow'), Type.Literal('Deny')], {
          description: 'Determines whether the statement allows or denies access to the resource.',
        }),
        principal: Type.Array(PrincipalSchema, {
          description:
            'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
        }),
        action: Type.Array(OperationSchema, {
          description:
            'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
        }),
        condition: Type.Optional(
          Type.Record(Type.String(), ConditionKeyValueMapSchema, {
            minProperties: 0,
            maxProperties: 10,
            description:
              '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policy/:resourceArn/statements/:statementId/',
    tbValidator(
      'param',
      Type.Object({
        resourceArn: Type.String({ minLength: 1, maxLength: 1011 }),
        statementId: Type.String({
          pattern: '^([0-9a-zA-Z][_-]?)+$',
          minLength: 1,
          maxLength: 100,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expectedRevisionId: Type.Optional(
          Type.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 5 }),
        ),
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
