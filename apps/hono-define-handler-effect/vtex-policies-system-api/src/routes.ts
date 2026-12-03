import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const AccountTypeSchema = Schema.Literals([0, 1]).annotate({ jsonSchemaExamples: [0] })

export type AccountType = Schema.Schema.Type<typeof AccountTypeSchema>

export const AccountSchema = Schema.Struct({
  accountType: Schema.optionalKey(AccountTypeSchema),
  id: Schema.optionalKey(Schema.String),
  isActive: Schema.optionalKey(Schema.Boolean),
  isOperating: Schema.optionalKey(Schema.Boolean),
  mainAccountName: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  operationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const EvaluatePolicyRequestSchema = Schema.Struct({
  context: Schema.Unknown.pipe(
    Schema.withDecodingDefault(Effect.succeed({ brandId: '2000001', discountPercentage: '91.00' })),
  ).annotate({ description: 'Conditions that the Policy needs to satisfy' }),
  resource: Schema.String.pipe(
    Schema.withDecodingDefault(
      Effect.succeed('vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert'),
    ),
  ).annotate({ description: 'Scope on which this policy must be evaluated' }),
})

export type EvaluatePolicyRequest = Schema.Schema.Type<typeof EvaluatePolicyRequestSchema>

export const PolicyActionGetResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Action ID' })),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Metadata object from the current action' }),
  ),
})

export type PolicyActionGetResponse = Schema.Schema.Type<typeof PolicyActionGetResponseSchema>

export const StatementGetResponseSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Action ID. The possible values can be `SendSlackMessage`, `SendEmail`, and `DeactivatePromotions`',
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'Data inside of the actions' }),
      ),
    }).annotate({ description: 'Actions that the Policy will execute' }),
  ),
  condition: Schema.optionalKey(
    Schema.Struct({
      conditions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            conditions: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'These are the conditions the actions can have. The possible values are `[]`, `stringEquals`, and `numericGreaterThan`',
              }),
            ),
            key: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The element that will define what the policy will influence. This field has the possible values `skuId`, `brandId`, `discountPercentage`',
              }),
            ),
            operation: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The action of the condition. This operation possible values are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
              }),
            ),
            values: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'Value of the key' }),
            ),
          }),
        ).annotate({ description: 'List of conditions that will activate the policy' }),
      ),
    }).annotate({
      description:
        'Condition to activate this policy. This object can have a maximum of ten recursive conditions',
    }),
  ),
  effect: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Allow'))).annotate({
    description:
      'This field is not functional at the moment. To create a correct request, fill the field with `Allow`',
  }),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This operation will determine if all the conditions need to be valid or at least one of them, if the conditions array is not empty.  The possible values to these fields are `None`, `stringEquals`, `stringEqualsIgnoreCase`, `numericEquals`, `numericLessThan`, `numericLessThanEquals`,   `numericGreaterThan`, `numericGreaterThanEquals`, `bool`, `not`, `or`, `and`, `dateTimeUtcGreaterThan`, `dateTimeUtcLessThan`, and `between`',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Scope on which this policy must be evaluated' }),
  ),
})

export type StatementGetResponse = Schema.Schema.Type<typeof StatementGetResponseSchema>

export const PolicyGetResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Policy description. This description is only for internal use of identification',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Policy ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Policy Name' })),
  statements: Schema.optionalKey(
    Schema.Array(StatementGetResponseSchema).annotate({
      description: 'Requirements to the Policy be applied',
    }),
  ),
})

export type PolicyGetResponse = Schema.Schema.Type<typeof PolicyGetResponseSchema>

export const PolicySaveRequestSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'Policy description. This description is only for internal use of identification',
  }),
  name: Schema.String.annotate({ description: 'Policy Name' }),
  statements: Schema.Array(StatementGetResponseSchema).annotate({
    description: 'Requirements to the Policy be applied',
  }),
})

export type PolicySaveRequest = Schema.Schema.Type<typeof PolicySaveRequestSchema>

export const postApiPolicyEngineEvaluateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EvaluatePolicyRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Array(PolicyActionGetResponseSchema).annotate({
      jsonSchemaExamples: [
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
  ),
})

export const getApiPolicyEnginePoliciesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(PolicyGetResponseSchema).annotate({
      jsonSchemaExamples: [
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
  ),
})

export const getApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('pa_test_001'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(PolicyGetResponseSchema).annotate({
      jsonSchemaExamples: [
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
  ),
})

export const putApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('pa_test_001'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PolicySaveRequestSchema),
})

export const postApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('pa_test_001'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PolicySaveRequestSchema),
})

export const deleteApiPolicyEnginePoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('pa_test_001'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})
