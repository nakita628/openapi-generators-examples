import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BulkUpdateNegativeKeywordRequestSchema,
  BulkUpdateNegativeKeywordResponseSchema,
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

export const bulkUpdateNegativeKeywordHandler = new Hono().post(
  '/bulk_update_negative_keyword',
  describeRoute({
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the statuses of existing negative keywords, in bulk.<br /><br />Specify the <b>negativeKeywordId</b> and <b>negativeKeywordStatus</b> in the request body.',
    operationId: 'bulkUpdateNegativeKeyword',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BulkUpdateNegativeKeywordResponseSchema)),
          },
        },
        description: 'Success',
      },
      '207': { description: 'Multi Status' },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '36337': {
              category: 'REQUEST',
              description:
                'You have exceeded the maximum number of negative keyword requests in a bulk. Only {maxSupportedNegativeKeywordRequestNumberInBulk} Ids are supported per call.',
              domain: 'API_MARKETING',
            },
            '36340': {
              category: 'REQUEST',
              description: 'No negative keyword found for negative keyword id {negativeKeywordId}.',
              domain: 'API_MARKETING',
            },
            '36341': {
              category: 'REQUEST',
              description:
                'There are duplicate negative keyword Ids in this request. You must remove the duplicate(s).',
              domain: 'API_MARKETING',
            },
            '36342': {
              category: 'REQUEST',
              description:
                'NegativeKeywordStatus is missing or invalid. It is required for update.',
              domain: 'API_MARKETING',
            },
            '36343': {
              category: 'REQUEST',
              description:
                'Negative keyword with negative keyword id {negativeKeywordId} is already archived and cannot be updated.',
              domain: 'API_MARKETING',
            },
            '36348': {
              category: 'REQUEST',
              description: "Negative keyword id 'negativeKeywordId' is required.",
              domain: 'API_MARKETING',
            },
            '36349': {
              category: 'REQUEST',
              description: "The 'negativeKeywordId' is invalid.",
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
  validator('json', toStandardSchemaV1(BulkUpdateNegativeKeywordRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
