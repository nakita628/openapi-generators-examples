import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BulkCreateNegativeKeywordRequestSchema,
  BulkCreateNegativeKeywordResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const bulkCreateNegativeKeywordHandler = new Hono().post(
  '/bulk_create_negative_keyword',
  describeRoute({
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method adds negative keywords, in bulk, to an existing ad group in a PLA campaign that uses the Cost Per Click (CPC) funding model.<br /><br />Specify the <b>campaignId</b> and <b>adGroupId</b> in the request body, along with the <b>negativeKeywordText</b> and <b>negativeKeywordMatchType</b>.<br /><br />Call the <a href="/api-docs/sell/marketing/resources/campaign/methods/getCampaigns">getCampaigns</a> method to retrieve a list of current campaign IDs for a specified seller.',
    operationId: 'bulkCreateNegativeKeyword',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BulkCreateNegativeKeywordResponseSchema)),
          },
        },
        description: 'Success',
      },
      '207': { description: 'Multi Status' },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '35033': {
              category: 'REQUEST',
              description: 'At least one request is required for bulk requests.',
              domain: 'API_MARKETING',
            },
            '35035': {
              category: 'REQUEST',
              description: 'The campaign with campaign id {campaign_id} has ended.',
              domain: 'API_MARKETING',
            },
            '35045': {
              category: 'REQUEST',
              description: 'No campaign found for campaign id {campaign_id}.',
              domain: 'API_MARKETING',
            },
            '36210': {
              category: 'REQUEST',
              description: 'No ad group found for ad group id {ad_group_id}.',
              domain: 'API_MARKETING',
            },
            '36219': {
              category: 'REQUEST',
              description: 'The ad group with ad group id {ad_group_id} has been archived.',
              domain: 'API_MARKETING',
            },
            '36323': {
              category: 'REQUEST',
              description:
                "'negativeKeywordText' {negativeKeywordText} and 'negativeKeywordMatchType' {negativeKeywordMatchType} already exists for this Campaign.",
              domain: 'API_MARKETING',
            },
            '36330': {
              category: 'REQUEST',
              description:
                'The provided negative keyword match type is not supported. Valid values are: {negativeKeywordMatchTypeValues}.',
              domain: 'API_MARKETING',
            },
            '36331': {
              category: 'REQUEST',
              description:
                "'negativeKeywordText' {negativeKeywordText} and 'negativeKeywordMatchType' {negativeKeywordMatchType} already exists for this Ad Group.",
              domain: 'API_MARKETING',
            },
            '36332': {
              category: 'REQUEST',
              description:
                "'negativeKeywordText' {negativeKeywordText} cannot be more than {maxNegativeKeywordTextLength} characters.",
              domain: 'API_MARKETING',
            },
            '36333': {
              category: 'REQUEST',
              description: "'negativeKeywordText' cannot be null or empty",
              domain: 'API_MARKETING',
            },
            '36334': {
              category: 'REQUEST',
              description: "'negativeKeywordText' contains invalid characters {invalidCharacters}",
              domain: 'API_MARKETING',
            },
            '36335': {
              category: 'REQUEST',
              description:
                'You have exceeded the maximum number of negative keyword for an ad group. Only {maxSupportedNegativeKeywordNumber} Ids are supported per ad group.',
              domain: 'API_MARKETING',
            },
            '36336': {
              category: 'REQUEST',
              description:
                "'negativeKeywordText' {negativeKeywordText} cannot have total number of words more than {maxWordsInNegativeKeyword} words.",
              domain: 'API_MARKETING',
            },
            '36337': {
              category: 'REQUEST',
              description:
                'You have exceeded the maximum number of negative keyword requests in a bulk. Only {maxSupportedNegativeKeywordRequestNumberInBulk} Ids are supported per call.',
              domain: 'API_MARKETING',
            },
            '36338': {
              category: 'REQUEST',
              description:
                "There are duplicate 'negativeKeywordText' and 'negativeKeywordMatchType' combination in this request. You must remove the duplicate(s).",
              domain: 'API_MARKETING',
            },
            '36339': {
              category: 'REQUEST',
              description:
                'Total negative keyword requests exceed the current AdGroup negative keyword capacity, which is {maxSupportedNegativeKeywordRequestNumber}.',
              domain: 'API_MARKETING',
            },
            '36345': {
              category: 'REQUEST',
              description: "'campaignId' and 'adGroupId' are required.",
              domain: 'API_MARKETING',
            },
            '36346': {
              category: 'REQUEST',
              description:
                'You have exceeded the maximum number of negative keyword for a campaign. Only {maxSupportedNegativeKeywordNumberCampaign} Ids are supported per campaign.',
              domain: 'API_MARKETING',
            },
          },
        },
      },
      '403': { description: 'Forbidden' },
      '409': {
        description: 'Conflict',
        'x-response-codes': {
          errors: {
            '35089': {
              category: 'BUSINESS',
              description:
                'We are currently testing a premium ads product with a small invite-only group. We will share more information when we are ready to expand.',
              domain: 'API_MARKETING',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '35001': {
              category: 'APPLICATION',
              description:
                'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
              domain: 'API_MARKETING',
            },
          },
        },
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    tags: ['negative_keyword'],
  }),
  validator('json', toStandardSchemaV1(BulkCreateNegativeKeywordRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
