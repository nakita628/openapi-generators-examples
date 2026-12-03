import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PagedComplianceViolationCollectionSchema } from '../components'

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

export const listingViolationHandler = new Hono().get(
  '/listing_violation',
  describeRoute({
    description:
      "This call returns specific listing violations for the supported listing compliance types. Only one compliance type can be passed in per call, and the response will include all the listing violations for this compliance type, and listing violations are grouped together by eBay listing ID. See ComplianceTypeEnum for more information on the supported listing compliance types. This method also has pagination control. Note: A maximum of 2000 listing violations will be returned in a result set. If the seller has more than 2000 listing violations, some/all of those listing violations must be corrected before additional listing violations will be retrieved. The user should pay attention to the total value in the response. If this value is '2000', it is possible that the seller has more than 2000 listing violations, but this field maxes out at 2000. Note: In a future release of this API, the seller will be able to pass in a specific eBay listing ID as a query parameter to see if this specific listing has any violations. Note: Only mocked non-compliant listing data will be returned for this call in the Sandbox environment, and not specific to the seller. However, the user can still use this mock data to experiment with the compliance type filters and pagination control.",
    operationId: 'getListingViolations',
    responses: {
      '200': {
        content: {
          'application/json;charset=UTF-8': {
            schema: resolver(toStandardSchemaV1(PagedComplianceViolationCollectionSchema)),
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
            '850102': {
              category: 'REQUEST',
              description: 'Marketplace ID is missing',
              domain: 'API_COMPLIANCE',
            },
            '850109': {
              category: 'REQUEST',
              description: 'Single compliance type is supported per API call',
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
            '850112': {
              category: 'REQUEST',
              description: 'Invalid listing_id specified',
              domain: 'API_COMPLIANCE',
            },
            '850113': {
              category: 'REQUEST',
              description: 'listing_id not specified',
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
    tags: ['listing_violation'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        compliance_type: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        listing_id: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        filter: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
