import { Type, type Static } from 'typebox'

export const AccountTypeSchema = Type.Union([Type.Literal(0), Type.Literal(1)], {
  ref: 'AccountType',
  examples: [0],
})

export type AccountType = Static<typeof AccountTypeSchema>

export const AccountSchema = Type.Object(
  {
    accountType: Type.Optional(AccountTypeSchema),
    id: Type.Optional(Type.String()),
    isActive: Type.Optional(Type.Boolean()),
    isOperating: Type.Optional(Type.Boolean()),
    mainAccountName: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    operationDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const EvaluatePolicyRequestSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Any({
        description: 'Conditions that the Policy needs to satisfy',
        default: { brandId: '2000001', discountPercentage: '91.00' },
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description: 'Scope on which this policy must be evaluated',
        default: 'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
      }),
    ),
  },
  { ref: 'EvaluatePolicyRequest' },
)

export type EvaluatePolicyRequest = Static<typeof EvaluatePolicyRequestSchema>

export const PolicyActionGetResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Action ID' })),
    metadata: Type.Optional(Type.Any({ description: 'Metadata object from the current action' })),
  },
  { ref: 'PolicyActionGetResponse' },
)

export type PolicyActionGetResponse = Static<typeof PolicyActionGetResponseSchema>

export const StatementGetResponseSchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description:
                'Action ID. The possible values can be `SendSlackMessage`, `SendEmail`, and `DeactivatePromotions`',
            }),
          ),
          metadata: Type.Optional(Type.Any({ description: 'Data inside of the actions' })),
        },
        { description: 'Actions that the Policy will execute' },
      ),
    ),
    condition: Type.Optional(
      Type.Object(
        {
          conditions: Type.Optional(
            Type.Array(
              Type.Object({
                conditions: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'These are the conditions the actions can have. The possible values are `[]`, `stringEquals`, and `numericGreaterThan`',
                  }),
                ),
                key: Type.Optional(
                  Type.String({
                    description:
                      'The element that will define what the policy will influence. This field has the possible values `skuId`, `brandId`, `discountPercentage`',
                  }),
                ),
                operation: Type.Optional(
                  Type.String({
                    description:
                      'The action of the condition. This operation possible values are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
                  }),
                ),
                values: Type.Optional(
                  Type.Array(Type.String(), { description: 'Value of the key' }),
                ),
              }),
              { description: 'List of conditions that will activate the policy' },
            ),
          ),
        },
        {
          description:
            'Condition to activate this policy. This object can have a maximum of ten recursive conditions',
        },
      ),
    ),
    effect: Type.Optional(
      Type.String({
        description:
          'This field is not functional at the moment. To create a correct request, fill the field with `Allow`',
        default: 'Allow',
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description:
          'This operation will determine if all the conditions need to be valid or at least one of them, if the conditions array is not empty.  The possible values to these fields are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
      }),
    ),
    resource: Type.Optional(
      Type.String({ description: 'Scope on which this policy must be evaluated' }),
    ),
  },
  { ref: 'StatementGetResponse' },
)

export type StatementGetResponse = Static<typeof StatementGetResponseSchema>

export const PolicyGetResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Policy description. This description is only for internal use of identification',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Policy ID' })),
    name: Type.Optional(Type.String({ description: 'Policy Name' })),
    statements: Type.Optional(
      Type.Array(StatementGetResponseSchema, {
        description: 'Requirements to the Policy be applied',
      }),
    ),
  },
  { ref: 'PolicyGetResponse' },
)

export type PolicyGetResponse = Static<typeof PolicyGetResponseSchema>

export const PolicySaveRequestSchema = Type.Object(
  {
    description: Type.String({
      description:
        'Policy description. This description is only for internal use of identification',
    }),
    name: Type.String({ description: 'Policy Name' }),
    statements: Type.Array(StatementGetResponseSchema, {
      description: 'Requirements to the Policy be applied',
    }),
  },
  { ref: 'PolicySaveRequest' },
)

export type PolicySaveRequest = Static<typeof PolicySaveRequestSchema>
