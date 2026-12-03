import { t, type UnwrapSchema } from 'elysia'
import { PolicyActionGetResponseSchema, PolicyGetResponseSchema } from '../../components/schemas'

export const ApiModel = {
  Policy_EvaluateHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  Policy_EvaluateResponse200: t.Array(PolicyActionGetResponseSchema, {
    example: [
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
  }),
  Policy_ListHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  Policy_ListResponse200: t.Array(PolicyGetResponseSchema, {
    example: [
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
                { conditions: [], key: 'brandId', operation: 'stringEquals', values: ['2000001'] },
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
            resource: 'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
          },
        ],
      },
    ],
  }),
  Policy_GetParams: t.Object({ id: t.String({ default: 'pa_test_001' }) }),
  Policy_GetHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  Policy_GetResponse200: t.Array(PolicyGetResponseSchema, {
    example: [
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
                { conditions: [], key: 'brandId', operation: 'stringEquals', values: ['2000001'] },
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
            resource: 'vrn:vtex.promotions-alert:aws-us-east-1:kamila:master:/_v/promotions_alert',
          },
        ],
      },
    ],
  }),
  putApiPolicyEnginePoliciesByIdParams: t.Object({ id: t.String({ default: 'pa_test_001' }) }),
  putApiPolicyEnginePoliciesByIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  Policy_CreateOrUpdateParams: t.Object({ id: t.String({ default: 'pa_test_001' }) }),
  Policy_CreateOrUpdateHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  Policy_DeleteParams: t.Object({ id: t.String({ default: 'pa_test_001' }) }),
  Policy_DeleteHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
