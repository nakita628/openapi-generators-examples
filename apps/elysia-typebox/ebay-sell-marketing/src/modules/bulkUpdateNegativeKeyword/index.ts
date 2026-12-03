import { Elysia, t } from 'elysia'
import {
  BulkUpdateNegativeKeywordRequestSchema,
  BulkUpdateNegativeKeywordResponseSchema,
  ErrorSchema,
  ErrorParameterSchema,
  UpdateNegativeKeywordIdRequestSchema,
  UpdateNegativeKeywordResponseSchema,
} from '../../components/schemas'
import { BulkUpdateNegativeKeywordModel } from './model'

export const bulkUpdateNegativeKeyword = new Elysia()
  .model({
    BulkUpdateNegativeKeywordRequest: BulkUpdateNegativeKeywordRequestSchema,
    BulkUpdateNegativeKeywordResponse: BulkUpdateNegativeKeywordResponseSchema,
    Error: ErrorSchema,
    ErrorParameter: ErrorParameterSchema,
    UpdateNegativeKeywordIdRequest: UpdateNegativeKeywordIdRequestSchema,
    UpdateNegativeKeywordResponse: UpdateNegativeKeywordResponseSchema,
  })
  .post('/bulk_update_negative_keyword', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkUpdateNegativeKeywordRequest',
    response: {
      200: 'BulkUpdateNegativeKeywordResponse',
      207: t.Void(),
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['negative_keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the statuses of existing negative keywords, in bulk.<br /><br />Specify the <b>negativeKeywordId</b> and <b>negativeKeywordStatus</b> in the request body.',
      operationId: 'bulkUpdateNegativeKeyword',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
