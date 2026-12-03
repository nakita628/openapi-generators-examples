import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  BusinessLineSchema,
  BusinessLineInfoSchema,
  BusinessLineInfoUpdateSchema,
  CapabilityProblemSchema,
  CapabilityProblemEntitySchema,
  CapabilityProblemEntityRecursiveSchema,
  FinancierSchema,
  RemediatingActionSchema,
  ServiceErrorSchema,
  SourceOfFundsSchema,
  VerificationErrorSchema,
  VerificationErrorRecursiveSchema,
  WebDataSchema,
  WebDataExemptionSchema,
} from '../../components/schemas'
import { BusinesslinesModel } from './model'

export const businesslines = new Elysia()
  .model({
    Amount: AmountSchema,
    BusinessLine: BusinessLineSchema,
    BusinessLineInfo: BusinessLineInfoSchema,
    BusinessLineInfoUpdate: BusinessLineInfoUpdateSchema,
    CapabilityProblem: CapabilityProblemSchema,
    CapabilityProblemEntity: CapabilityProblemEntitySchema,
    CapabilityProblemEntityRecursive: CapabilityProblemEntityRecursiveSchema,
    Financier: FinancierSchema,
    RemediatingAction: RemediatingActionSchema,
    ServiceError: ServiceErrorSchema,
    SourceOfFunds: SourceOfFundsSchema,
    VerificationError: VerificationErrorSchema,
    VerificationErrorRecursive: VerificationErrorRecursiveSchema,
    WebData: WebDataSchema,
    WebDataExemption: WebDataExemptionSchema,
  })
  .post('/businessLines', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BusinessLineInfo',
    response: {
      200: 'BusinessLine',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Business lines'],
      summary: 'Create a business line',
      description:
        "Creates a business line. \n\nThis resource contains information about your user's line of business, including their industry and their source of funds. Adyen uses this information to verify your users as required by payment industry regulations.Adyen informs you of the verification results through webhooks or API responses.\n\nYou can create a maximum of 200 business lines per legal entity for payment processing.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n",
      operationId: 'post-businessLines',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/businessLines/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BusinesslinesModel.getBusinessLinesIdParams,
    response: {
      200: 'BusinessLine',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Business lines'],
      summary: 'Get a business line',
      description:
        'Returns the detail of a business line.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-businessLines-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .delete('/businessLines/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BusinesslinesModel.deleteBusinessLinesIdParams,
    response: {
      204: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Business lines'],
      summary: 'Delete a business line',
      description:
        "Deletes a business line.\n\n >If you delete a business line linked to a [payment method](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api), it can affect your merchant account's ability to use the [payment method](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/paymentMethodSettings). The business line is removed from all linked merchant accounts.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n",
      operationId: 'delete-businessLines-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/businessLines/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BusinesslinesModel.patchBusinessLinesIdParams,
    body: 'BusinessLineInfoUpdate',
    response: {
      200: 'BusinessLine',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Business lines'],
      summary: 'Update a business line',
      description:
        'Updates a business line.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'patch-businessLines-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
