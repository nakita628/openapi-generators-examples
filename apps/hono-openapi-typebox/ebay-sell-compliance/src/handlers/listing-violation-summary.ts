import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ComplianceSummarySchema } from '../components'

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
            schema: resolver(toStandardSchemaV1(ComplianceSummarySchema)),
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
    toStandardSchemaV1(Type.Object({ compliance_type: Type.Optional(Type.String()) })),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
