import { Elysia, t } from 'elysia'
import {
  CreateNegativeKeywordRequestSchema,
  NegativeKeywordSchema,
  NegativeKeywordPagedCollectionResponseSchema,
  UpdateNegativeKeywordRequestSchema,
} from '../../components/schemas'
import { NegativeKeywordModel } from './model'

export const negativeKeyword = new Elysia()
  .model({
    CreateNegativeKeywordRequest: CreateNegativeKeywordRequestSchema,
    NegativeKeyword: NegativeKeywordSchema,
    NegativeKeywordPagedCollectionResponse: NegativeKeywordPagedCollectionResponseSchema,
    UpdateNegativeKeywordRequest: UpdateNegativeKeywordRequestSchema,
  })
  .get('/negative_keyword', ({ query }) => { throw new Error('Not implemented') }, {
    query: NegativeKeywordModel.getNegativeKeywordsQuery,
    response: {
      200: 'NegativeKeywordPagedCollectionResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['negative_keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method can be used to retrieve all of the negative keywords for ad groups in PLA campaigns that use the Cost Per Click (CPC) funding model.<br /><br />The results can be filtered using the <b>campaign_ids</b>, <b>ad_group_ids</b>, and <b>negative_keyword_status</b> query parameters.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a seller.',
      operationId: 'getNegativeKeywords',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .post('/negative_keyword', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateNegativeKeywordRequest',
    response: {
      201: NegativeKeywordModel.createNegativeKeywordResponse201,
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['negative_keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method adds a negative keyword to an existing ad group in a PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />Specify the <b>campaignId</b> and <b>adGroupId</b> in the request body, along with the <b>negativeKeywordText</b> and <b>negativeKeywordMatchType</b>.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a specified seller.',
      operationId: 'createNegativeKeyword',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .get('/negative_keyword/:negative_keyword_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NegativeKeywordModel.getNegativeKeywordParams,
    response: {
      200: 'NegativeKeyword',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['negative_keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method retrieves details on a specific negative keyword.<br /><br />In the request, specify the <b>negative_keyword_id</b> as a path parameter.',
      operationId: 'getNegativeKeyword',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .put('/negative_keyword/:negative_keyword_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NegativeKeywordModel.updateNegativeKeywordParams,
    body: 'UpdateNegativeKeywordRequest',
    response: {
      204: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['negative_keyword'],
      description:
        '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the status of an existing negative keyword.<br /><br />Specify the <b>negative_keyword_id</b> as a path parameter, and specify the <b>negativeKeywordStatus</b> in the request body.',
      operationId: 'updateNegativeKeyword',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
