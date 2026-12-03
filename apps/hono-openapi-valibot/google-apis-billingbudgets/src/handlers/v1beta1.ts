import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GoogleCloudBillingBudgetsV1beta1BudgetSchema,
  GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema,
  GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema,
  GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema,
  GoogleProtobufEmptySchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    describeRoute({
      description:
        "Returns a budget. WARNING: There are some fields exposed on the Google Cloud Console that aren't available on this API. When reading from the API, you will not see these fields in the return value, though they may have been set in the Cloud Console.",
      operationId: 'billingbudgets.billingAccounts.budgets.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleCloudBillingBudgetsV1beta1BudgetSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['billingAccounts'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta1/:name',
    describeRoute({
      description: 'Deletes a budget. Returns successfully if already deleted.',
      operationId: 'billingbudgets.billingAccounts.budgets.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['billingAccounts'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1beta1/:name',
    describeRoute({
      description:
        "Updates a budget and returns the updated budget. WARNING: There are some fields exposed on the Google Cloud Console that aren't available on this API. Budget fields that are not exposed in this API will not be changed by this method.",
      operationId: 'billingbudgets.billingAccounts.budgets.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleCloudBillingBudgetsV1beta1BudgetSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['billingAccounts'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/budgets',
    describeRoute({
      description:
        "Returns a list of budgets for a billing account. WARNING: There are some fields exposed on the Google Cloud Console that aren't available on this API. When reading from the API, you will not see these fields in the return value, though they may have been set in the Cloud Console.",
      operationId: 'billingbudgets.billingAccounts.budgets.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['billingAccounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:parent/budgets',
    describeRoute({
      description:
        'Creates a new budget. See [Quotas and limits](https://cloud.google.com/billing/quotas) for more information on the limits of the number of budgets you can create.',
      operationId: 'billingbudgets.billingAccounts.budgets.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleCloudBillingBudgetsV1beta1BudgetSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['billingAccounts'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
