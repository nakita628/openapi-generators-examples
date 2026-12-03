import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountTypeSchema = type('0 | 1')

export type AccountType = typeof AccountTypeSchema.infer

export const AccountSchema = type({
  'accountType?': AccountTypeSchema,
  'id?': 'string',
  'isActive?': 'boolean',
  'isOperating?': 'boolean',
  'mainAccountName?': 'string',
  'name?': 'string',
  'operationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Account = typeof AccountSchema.infer

export const EvaluatePolicyRequestSchema = type({
  context: type('unknown').describe('Conditions that the Policy needs to satisfy'),
  resource: type('string').describe('Scope on which this policy must be evaluated'),
})

export type EvaluatePolicyRequest = typeof EvaluatePolicyRequestSchema.infer

export const PolicyActionGetResponseSchema = type({
  'id?': type('string').describe('Action ID'),
  'metadata?': type('unknown').describe('Metadata object from the current action'),
})

export type PolicyActionGetResponse = typeof PolicyActionGetResponseSchema.infer

export const StatementGetResponseSchema = type({
  'actions?': type({
    'id?': type('string').describe(
      'Action ID. The possible values can be `SendSlackMessage`, `SendEmail`, and `DeactivatePromotions`',
    ),
    'metadata?': type('unknown').describe('Data inside of the actions'),
  }).describe('Actions that the Policy will execute'),
  'condition?': type({
    'conditions?': type(
      type({
        'conditions?': type('string[]').describe(
          'These are the conditions the actions can have. The possible values are `[]`, `stringEquals`, and `numericGreaterThan`',
        ),
        'key?': type('string').describe(
          'The element that will define what the policy will influence. This field has the possible values `skuId`, `brandId`, `discountPercentage`',
        ),
        'operation?': type('string').describe(
          'The action of the condition. This operation possible values are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
        ),
        'values?': type('string[]').describe('Value of the key'),
      }),
    )
      .array()
      .describe('List of conditions that will activate the policy'),
  }).describe(
    'Condition to activate this policy. This object can have a maximum of ten recursive conditions',
  ),
  effect: type('string').describe(
    'This field is not functional at the moment. To create a correct request, fill the field with `Allow`',
  ),
  'operation?': type('string').describe(
    'This operation will determine if all the conditions need to be valid or at least one of them, if the conditions array is not empty.  The possible values to these fields are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
  ),
  'resource?': type('string').describe('Scope on which this policy must be evaluated'),
})

export type StatementGetResponse = typeof StatementGetResponseSchema.infer

export const PolicyGetResponseSchema = type({
  'description?': type('string').describe(
    'Policy description. This description is only for internal use of identification',
  ),
  'id?': type('string').describe('Policy ID'),
  'name?': type('string').describe('Policy Name'),
  'statements?': type(StatementGetResponseSchema)
    .array()
    .describe('Requirements to the Policy be applied'),
})

export type PolicyGetResponse = typeof PolicyGetResponseSchema.infer

export const PolicySaveRequestSchema = type({
  description: type('string').describe(
    'Policy description. This description is only for internal use of identification',
  ),
  name: type('string').describe('Policy Name'),
  statements: type(StatementGetResponseSchema)
    .array()
    .describe('Requirements to the Policy be applied'),
})

export type PolicySaveRequest = typeof PolicySaveRequestSchema.infer

export const postApiPolicyEngineEvaluateHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': EvaluatePolicyRequestSchema['~standard'] },
  response: { '~standard': type(PolicyActionGetResponseSchema).array()['~standard'] },
})

export const getApiPolicyEnginePoliciesHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(PolicyGetResponseSchema).array()['~standard'] },
})

export const getApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type(PolicyGetResponseSchema).array()['~standard'] },
})

export const putApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': PolicySaveRequestSchema['~standard'] },
})

export const postApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': PolicySaveRequestSchema['~standard'] },
})

export const deleteApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})
