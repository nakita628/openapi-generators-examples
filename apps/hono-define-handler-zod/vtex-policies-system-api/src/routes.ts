import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountTypeSchema = z.union([z.literal(0), z.literal(1)]).meta({ examples: [0] })

export type AccountType = z.infer<typeof AccountTypeSchema>

export const AccountSchema = z.object({
  accountType: AccountTypeSchema.exactOptional(),
  id: z.string().exactOptional(),
  isActive: z.boolean().exactOptional(),
  isOperating: z.boolean().exactOptional(),
  mainAccountName: z.string().exactOptional(),
  name: z.string().exactOptional(),
  operationDate: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Account = z.infer<typeof AccountSchema>

export const EvaluatePolicyRequestSchema = z.object({
  context: z
    .any()
    .default({ brandId: '2000001', discountPercentage: '91.00' })
    .meta({ description: 'Conditions that the Policy needs to satisfy' }),
  resource: z
    .string()
    .default('vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert')
    .meta({ description: 'Scope on which this policy must be evaluated' }),
})

export type EvaluatePolicyRequest = z.infer<typeof EvaluatePolicyRequestSchema>

export const PolicyActionGetResponseSchema = z.object({
  id: z.string().meta({ description: 'Action ID' }).exactOptional(),
  metadata: z
    .any()
    .meta({ description: 'Metadata object from the current action' })
    .exactOptional(),
})

export type PolicyActionGetResponse = z.infer<typeof PolicyActionGetResponseSchema>

export const StatementGetResponseSchema = z.object({
  actions: z
    .object({
      id: z
        .string()
        .meta({
          description:
            'Action ID. The possible values can be `SendSlackMessage`, `SendEmail`, and `DeactivatePromotions`',
        })
        .exactOptional(),
      metadata: z.any().meta({ description: 'Data inside of the actions' }).exactOptional(),
    })
    .meta({ description: 'Actions that the Policy will execute' })
    .exactOptional(),
  condition: z
    .object({
      conditions: z
        .array(
          z.object({
            conditions: z
              .array(z.string())
              .meta({
                description:
                  'These are the conditions the actions can have. The possible values are `[]`, `stringEquals`, and `numericGreaterThan`',
              })
              .exactOptional(),
            key: z
              .string()
              .meta({
                description:
                  'The element that will define what the policy will influence. This field has the possible values `skuId`, `brandId`, `discountPercentage`',
              })
              .exactOptional(),
            operation: z
              .string()
              .meta({
                description:
                  'The action of the condition. This operation possible values are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
              })
              .exactOptional(),
            values: z.array(z.string()).meta({ description: 'Value of the key' }).exactOptional(),
          }),
        )
        .meta({ description: 'List of conditions that will activate the policy' })
        .exactOptional(),
    })
    .meta({
      description:
        'Condition to activate this policy. This object can have a maximum of ten recursive conditions',
    })
    .exactOptional(),
  effect: z
    .string()
    .default('Allow')
    .meta({
      description:
        'This field is not functional at the moment. To create a correct request, fill the field with `Allow`',
    }),
  operation: z
    .string()
    .meta({
      description:
        'This operation will determine if all the conditions need to be valid or at least one of them, if the conditions array is not empty.  The possible values to these fields are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
    })
    .exactOptional(),
  resource: z
    .string()
    .meta({ description: 'Scope on which this policy must be evaluated' })
    .exactOptional(),
})

export type StatementGetResponse = z.infer<typeof StatementGetResponseSchema>

export const PolicyGetResponseSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        'Policy description. This description is only for internal use of identification',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'Policy ID' }).exactOptional(),
  name: z.string().meta({ description: 'Policy Name' }).exactOptional(),
  statements: z
    .array(StatementGetResponseSchema)
    .meta({ description: 'Requirements to the Policy be applied' })
    .exactOptional(),
})

export type PolicyGetResponse = z.infer<typeof PolicyGetResponseSchema>

export const PolicySaveRequestSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        'Policy description. This description is only for internal use of identification',
    }),
  name: z.string().meta({ description: 'Policy Name' }),
  statements: z
    .array(StatementGetResponseSchema)
    .meta({ description: 'Requirements to the Policy be applied' }),
})

export type PolicySaveRequest = z.infer<typeof PolicySaveRequestSchema>

export const postApiPolicyEngineEvaluateHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: EvaluatePolicyRequestSchema,
  response: z
    .array(PolicyActionGetResponseSchema)
    .meta({
      examples: [
        [
          {
            id: 'SendSlackMessage',
            metadata: {
              alertDescription:
                'Avoid selling products from Berenice with a discount greater than 70%.',
              channel: 'C01NJFF35R6',
              relatedUsers: ['URUNDC2NB'],
            },
          },
        ],
      ],
    }),
})

export const getApiPolicyEnginePoliciesHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(PolicyGetResponseSchema).meta({
    examples: [
      [
        {
          description: 'TesteMarcosPromotionsAlert',
          id: 'pa_test_001',
          name: 'TestAlarmBerenice',
          statements: [
            {
              actions: [
                {
                  id: 'SendSlackMessage',
                  metadata: {
                    alertDescription:
                      'Avoid selling products from Berenice with a discount greater than 70%.',
                    channel: 'C01NJFF35R6',
                    relatedUsers: ['URUNDC2NB'],
                  },
                },
              ],
              condition: {
                conditions: [
                  {
                    conditions: [],
                    key: 'brandId',
                    operation: 'stringEquals',
                    values: ['2000001'],
                  },
                  {
                    conditions: [],
                    key: 'discountPercentage',
                    operation: 'numericGreaterThan',
                    values: ['70.00'],
                  },
                ],
                operation: 'and',
              },
              effect: 'Allow',
              resource:
                'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
            },
          ],
        },
      ],
    ],
  }),
})

export const getApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string().default('pa_test_001') }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z.array(PolicyGetResponseSchema).meta({
    examples: [
      [
        {
          description: 'TesteMarcosPromotionsAlert',
          id: 'pa_test_001',
          name: 'TestAlarmBerenice',
          statements: [
            {
              actions: [
                {
                  id: 'SendSlackMessage',
                  metadata: {
                    alertDescription:
                      'Avoid selling products from Berenice with a discount greater than 70%.',
                    channel: 'C01NJFF35R6',
                    relatedUsers: ['URUNDC2NB'],
                  },
                },
              ],
              condition: {
                conditions: [
                  {
                    conditions: [],
                    key: 'brandId',
                    operation: 'stringEquals',
                    values: ['2000001'],
                  },
                  {
                    conditions: [],
                    key: 'discountPercentage',
                    operation: 'numericGreaterThan',
                    values: ['70.00'],
                  },
                ],
                operation: 'and',
              },
              effect: 'Allow',
              resource:
                'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
            },
          ],
        },
      ],
    ],
  }),
})

export const putApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string().default('pa_test_001') }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: PolicySaveRequestSchema,
})

export const postApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string().default('pa_test_001') }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: PolicySaveRequestSchema,
})

export const deleteApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string().default('pa_test_001') }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
})
