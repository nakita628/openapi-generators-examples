import { t } from 'elysia'

export const AccountTypeSchema = t.UnionEnum([0, 1], {
  example: 0,
  title: 'AccountType',
  default: undefined,
})

export const AccountSchema = t.Object(
  {
    accountType: t.Optional(AccountTypeSchema),
    id: t.Optional(t.String()),
    isActive: t.Optional(t.Boolean()),
    isOperating: t.Optional(t.Boolean()),
    mainAccountName: t.Optional(t.String()),
    name: t.Optional(t.String()),
    operationDate: t.Optional(t.Date()),
  },
  { title: 'Account' },
)

export const EvaluatePolicyRequestSchema = t.Object({
  context: t.Object(
    {},
    {
      title: 'context',
      description: 'Conditions that the Policy needs to satisfy',
      default: { brandId: '2000001', discountPercentage: '91.00' },
    },
  ),
  resource: t.String({
    title: 'resource',
    description: 'Scope on which this policy must be evaluated',
    default: 'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
  }),
})

export const PolicyActionGetResponseSchema = t.Object(
  {
    id: t.Optional(t.String({ title: 'id', description: 'Action ID' })),
    metadata: t.Optional(
      t.Object({}, { title: 'metadata', description: 'Metadata object from the current action' }),
    ),
  },
  { title: 'PolicyActionGetResponse' },
)

export const StatementGetResponseSchema = t.Object({
  actions: t.Optional(
    t.Array(t.Unknown(), { title: 'actions', description: 'Actions that the Policy will execute' }),
  ),
  condition: t.Optional(
    t.Object(
      {
        conditions: t.Optional(
          t.Array(
            t.Object({
              conditions: t.Optional(
                t.Array(t.String(), {
                  title: 'conditions',
                  description:
                    'These are the conditions the actions can have. The possible values are `[]`, `stringEquals`, and `numericGreaterThan`',
                }),
              ),
              key: t.Optional(
                t.String({
                  title: 'key',
                  description:
                    'The element that will define what the policy will influence. This field has the possible values `skuId`, `brandId`, `discountPercentage`',
                }),
              ),
              operation: t.Optional(
                t.String({
                  title: 'operation',
                  description:
                    'The action of the condition. This operation possible values are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
                }),
              ),
              values: t.Optional(
                t.Array(t.String(), { title: 'values', description: 'Value of the key' }),
              ),
            }),
            { description: 'List of conditions that will activate the policy' },
          ),
        ),
      },
      {
        title: 'condition',
        description:
          'Condition to activate this policy. This object can have a maximum of ten recursive conditions',
      },
    ),
  ),
  effect: t.String({
    title: 'effect',
    description:
      'This field is not functional at the moment. To create a correct request, fill the field with `Allow`',
    default: 'Allow',
  }),
  operation: t.Optional(
    t.String({
      title: 'operation',
      description:
        'This operation will determine if all the conditions need to be valid or at least one of them, if the conditions array is not empty.  The possible values to these fields are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
    }),
  ),
  resource: t.Optional(
    t.String({ title: 'resource', description: 'Scope on which this policy must be evaluated' }),
  ),
})

export const PolicyGetResponseSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        title: 'description',
        description:
          'Policy description. This description is only for internal use of identification',
      }),
    ),
    id: t.Optional(t.String({ title: 'id', description: 'Policy ID' })),
    name: t.Optional(t.String({ title: 'name', description: 'Policy Name' })),
    statements: t.Optional(
      t.Array(StatementGetResponseSchema, {
        title: 'statements',
        description: 'Requirements to the Policy be applied',
      }),
    ),
  },
  { title: 'PolicyGetResponse' },
)

export const PolicySaveRequestSchema = t.Object({
  description: t.String({
    title: 'description',
    description: 'Policy description. This description is only for internal use of identification',
  }),
  name: t.String({ title: 'name', description: 'Policy Name' }),
  statements: t.Array(StatementGetResponseSchema, {
    title: 'statements',
    description: 'Requirements to the Policy be applied',
  }),
})
