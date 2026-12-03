import { Elysia } from 'elysia'
import {
  GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema,
  GoogleCloudBillingBudgetsV1beta1BudgetSchema,
  GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema,
  GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema,
  GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema,
  GoogleCloudBillingBudgetsV1beta1FilterSchema,
  GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema,
  GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema,
  GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema,
  GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema,
  GoogleProtobufEmptySchema,
  GoogleTypeDateSchema,
  GoogleTypeMoneySchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    GoogleCloudBillingBudgetsV1beta1AllUpdatesRule:
      GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema,
    GoogleCloudBillingBudgetsV1beta1Budget: GoogleCloudBillingBudgetsV1beta1BudgetSchema,
    GoogleCloudBillingBudgetsV1beta1BudgetAmount:
      GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema,
    GoogleCloudBillingBudgetsV1beta1CreateBudgetRequest:
      GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema,
    GoogleCloudBillingBudgetsV1beta1CustomPeriod:
      GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema,
    GoogleCloudBillingBudgetsV1beta1Filter: GoogleCloudBillingBudgetsV1beta1FilterSchema,
    GoogleCloudBillingBudgetsV1beta1LastPeriodAmount:
      GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema,
    GoogleCloudBillingBudgetsV1beta1ListBudgetsResponse:
      GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema,
    GoogleCloudBillingBudgetsV1beta1ThresholdRule:
      GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema,
    GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequest:
      GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleTypeDate: GoogleTypeDateSchema,
    GoogleTypeMoney: GoogleTypeMoneySchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.billingbudgetsBillingAccountsBudgetsGetParams,
    query: V1beta1Model.billingbudgetsBillingAccountsBudgetsGetQuery,
    response: { 200: 'GoogleCloudBillingBudgetsV1beta1Budget' },
    detail: {
      tags: ['billingAccounts'],
      description:
        "Returns a budget. WARNING: There are some fields exposed on the Google Cloud Console that aren't available on this API. When reading from the API, you will not see these fields in the return value, though they may have been set in the Cloud Console.",
      operationId: 'billingbudgets.billingAccounts.budgets.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-billing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-billing'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.billingbudgetsBillingAccountsBudgetsDeleteParams,
    query: V1beta1Model.billingbudgetsBillingAccountsBudgetsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['billingAccounts'],
      description: 'Deletes a budget. Returns successfully if already deleted.',
      operationId: 'billingbudgets.billingAccounts.budgets.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-billing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-billing'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.billingbudgetsBillingAccountsBudgetsPatchParams,
    query: V1beta1Model.billingbudgetsBillingAccountsBudgetsPatchQuery,
    body: 'GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequest',
    response: { 200: 'GoogleCloudBillingBudgetsV1beta1Budget' },
    detail: {
      tags: ['billingAccounts'],
      description:
        "Updates a budget and returns the updated budget. WARNING: There are some fields exposed on the Google Cloud Console that aren't available on this API. Budget fields that are not exposed in this API will not be changed by this method.",
      operationId: 'billingbudgets.billingAccounts.budgets.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-billing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-billing'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/budgets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.billingbudgetsBillingAccountsBudgetsListParams,
    query: V1beta1Model.billingbudgetsBillingAccountsBudgetsListQuery,
    response: { 200: 'GoogleCloudBillingBudgetsV1beta1ListBudgetsResponse' },
    detail: {
      tags: ['billingAccounts'],
      description:
        "Returns a list of budgets for a billing account. WARNING: There are some fields exposed on the Google Cloud Console that aren't available on this API. When reading from the API, you will not see these fields in the return value, though they may have been set in the Cloud Console.",
      operationId: 'billingbudgets.billingAccounts.budgets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-billing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-billing'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/budgets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.billingbudgetsBillingAccountsBudgetsCreateParams,
    query: V1beta1Model.billingbudgetsBillingAccountsBudgetsCreateQuery,
    body: 'GoogleCloudBillingBudgetsV1beta1CreateBudgetRequest',
    response: { 200: 'GoogleCloudBillingBudgetsV1beta1Budget' },
    detail: {
      tags: ['billingAccounts'],
      description:
        'Creates a new budget. See [Quotas and limits](https://cloud.google.com/billing/quotas) for more information on the limits of the number of budgets you can create.',
      operationId: 'billingbudgets.billingAccounts.budgets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-billing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-billing'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
