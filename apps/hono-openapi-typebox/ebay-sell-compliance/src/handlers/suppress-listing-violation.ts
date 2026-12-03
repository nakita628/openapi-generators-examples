import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SuppressViolationRequestSchema } from '../components'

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

export const suppressListingViolationHandler = new Hono().post(
  '/suppress_listing_violation',
  describeRoute({
    description:
      'This call suppresses a listing violation for a specific listing. Only listing violations in the AT_RISK state (returned in the violations.complianceState field of the getListingViolations call) can be suppressed. Note: At this time, the suppressViolation call only supports the suppressing of ASPECTS_ADOPTION listing violations in the AT_RISK state. In the future, it is possible that this method can be used to suppress other listing violation types. A successful call returns a http status code of 204 Success. There is no response payload. If the call is not successful, an error code will be returned stating the issue.',
    operationId: 'suppressViolation',
    responses: {
      '204': { description: 'Success' },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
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
            '850120': {
              category: 'REQUEST',
              description: 'Listing is already compliant. You can not suppress compliant listing',
              domain: 'API_COMPLIANCE',
            },
            '850121': {
              category: 'REQUEST',
              description:
                'Listing has required aspects not filled. You can not suppress the violation when required aspects are missing',
              domain: 'API_COMPLIANCE',
            },
            '850122': {
              category: 'REQUEST',
              description: 'Violation is already suppressed on this listing',
              domain: 'API_COMPLIANCE',
            },
          },
        },
      },
      '409': { description: 'Business error' },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '850001': {
              category: 'APPLICATION',
              description: 'Any System error',
              domain: 'API_COMPLIANCE',
            },
          },
        },
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.inventory'] }],
    tags: ['listing_violation'],
  }),
  validator('json', toStandardSchemaV1(SuppressViolationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
