import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ComplianceSummarySchema } from '../components'

export const listingViolationSummaryHandler = new Hono().get(
  '/listing_violation_summary',
  describeRoute({
    description:
      'This call returns listing violation counts for a seller. A user can pass in one or more compliance types through the compliance_type query parameter. See ComplianceTypeEnum for more information on the supported listing compliance types. Listing violations are returned for multiple marketplaces if the seller sells on multiple eBay marketplaces. Note: Only a canned response, with counts for all listing compliance types, is returned in the Sandbox environment. Due to this limitation, the compliance_type query parameter (if used) will not have an effect on the response.',
    operationId: 'getListingViolationsSummary',
    responses: {
      '200': {
        content: {
          'application/json;charset=UTF-8': {
            schema: resolver(Schema.toStandardSchemaV1(ComplianceSummarySchema)),
          },
        },
        description: 'Success',
      },
      '204': { description: 'No Content' },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '850101': {
              category: 'REQUEST',
              description: 'Marketplace ID is invalid',
              domain: 'API_COMPLIANCE',
            },
            '850110': {
              category: 'REQUEST',
              description: 'Compliance type is invalid',
              domain: 'API_COMPLIANCE',
            },
            '850111': {
              category: 'REQUEST',
              description: 'Compliance type is missing',
              domain: 'API_COMPLIANCE',
            },
            '850114': {
              category: 'REQUEST',
              description: 'Mandatory headers are missing',
              domain: 'API_COMPLIANCE',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '850001': {
              category: 'APPLICATION',
              description: 'Any System error. {additionalInfo}',
              domain: 'API_COMPLIANCE',
            },
          },
        },
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.inventory'] }],
    tags: ['listing_violation_summary'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ compliance_type: Schema.optionalKey(Schema.String) }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
