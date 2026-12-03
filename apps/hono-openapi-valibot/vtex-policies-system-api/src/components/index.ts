import * as v from 'valibot'

export const AccountTypeSchema = v.pipe(
  v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ examples: [0] })),
  v.metadata({ ref: 'AccountType' }),
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const AccountSchema = v.pipe(
  v.partial(
    v.object({
      accountType: AccountTypeSchema,
      id: v.string(),
      isActive: v.boolean(),
      isOperating: v.boolean(),
      mainAccountName: v.string(),
      name: v.string(),
      operationDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const EvaluatePolicyRequestSchema = v.pipe(
  v.object({
    context: v.pipe(
      v.optional(v.any(), { brandId: '2000001', discountPercentage: '91.00' }),
      v.description('Conditions that the Policy needs to satisfy'),
    ),
    resource: v.pipe(
      v.optional(
        v.string(),
        'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
      ),
      v.description('Scope on which this policy must be evaluated'),
    ),
  }),
  v.metadata({ ref: 'EvaluatePolicyRequest' }),
)

export type EvaluatePolicyRequest = v.InferOutput<typeof EvaluatePolicyRequestSchema>

export const PolicyActionGetResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Action ID')),
      metadata: v.pipe(v.any(), v.description('Metadata object from the current action')),
    }),
  ),
  v.metadata({ ref: 'PolicyActionGetResponse' }),
)

export type PolicyActionGetResponse = v.InferOutput<typeof PolicyActionGetResponseSchema>

export const StatementGetResponseSchema = v.pipe(
  v.object({
    actions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'Action ID. The possible values can be `SendSlackMessage`, `SendEmail`, and `DeactivatePromotions`',
              ),
            ),
            metadata: v.pipe(v.any(), v.description('Data inside of the actions')),
          }),
        ),
        v.description('Actions that the Policy will execute'),
      ),
    ),
    condition: v.optional(
      v.pipe(
        v.partial(
          v.object({
            conditions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    conditions: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'These are the conditions the actions can have. The possible values are `[]`, `stringEquals`, and `numericGreaterThan`',
                      ),
                    ),
                    key: v.pipe(
                      v.string(),
                      v.description(
                        'The element that will define what the policy will influence. This field has the possible values `skuId`, `brandId`, `discountPercentage`',
                      ),
                    ),
                    operation: v.pipe(
                      v.string(),
                      v.description(
                        'The action of the condition. This operation possible values are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
                      ),
                    ),
                    values: v.pipe(v.array(v.string()), v.description('Value of the key')),
                  }),
                ),
              ),
              v.description('List of conditions that will activate the policy'),
            ),
          }),
        ),
        v.description(
          'Condition to activate this policy. This object can have a maximum of ten recursive conditions',
        ),
      ),
    ),
    effect: v.pipe(
      v.optional(v.string(), 'Allow'),
      v.description(
        'This field is not functional at the moment. To create a correct request, fill the field with `Allow`',
      ),
    ),
    operation: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This operation will determine if all the conditions need to be valid or at least one of them, if the conditions array is not empty.  The possible values to these fields are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
        ),
      ),
    ),
    resource: v.optional(
      v.pipe(v.string(), v.description('Scope on which this policy must be evaluated')),
    ),
  }),
  v.metadata({ ref: 'StatementGetResponse' }),
)

export type StatementGetResponse = v.InferOutput<typeof StatementGetResponseSchema>

export const PolicyGetResponseSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Policy description. This description is only for internal use of identification',
        ),
      ),
      id: v.pipe(v.string(), v.description('Policy ID')),
      name: v.pipe(v.string(), v.description('Policy Name')),
      statements: v.pipe(
        v.array(StatementGetResponseSchema),
        v.description('Requirements to the Policy be applied'),
      ),
    }),
  ),
  v.metadata({ ref: 'PolicyGetResponse' }),
)

export type PolicyGetResponse = v.InferOutput<typeof PolicyGetResponseSchema>

export const PolicySaveRequestSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.string(),
      v.description(
        'Policy description. This description is only for internal use of identification',
      ),
    ),
    name: v.pipe(v.string(), v.description('Policy Name')),
    statements: v.pipe(
      v.array(StatementGetResponseSchema),
      v.description('Requirements to the Policy be applied'),
    ),
  }),
  v.metadata({ ref: 'PolicySaveRequest' }),
)

export type PolicySaveRequest = v.InferOutput<typeof PolicySaveRequestSchema>
