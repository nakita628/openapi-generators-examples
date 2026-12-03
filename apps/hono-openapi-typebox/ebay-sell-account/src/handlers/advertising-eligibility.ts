import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SellerEligibilityMultiProgramResponseSchema } from '../components'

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

export const advertisingEligibilityHandler = new Hono().get(
  '/advertising_eligibility',
  describeRoute({
    description:
      'This method allows developers to check the seller eligibility status for eBay advertising programs.',
    operationId: 'getAdvertisingEligibility',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SellerEligibilityMultiProgramResponseSchema)),
          },
        },
        description: 'Success',
      },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '50114': {
              category: 'REQUEST',
              description: "The HTTP request header 'X-EBAY-C-MARKETPLACE-ID' is required.",
              domain: 'API_ACCOUNT',
            },
            '50116': {
              category: 'REQUEST',
              description: 'Invalid program_type(s) {programTypes}.',
              domain: 'API_ACCOUNT',
            },
            '50117': {
              category: 'REQUEST',
              description:
                "Invalid marketplaceId in HTTP request header 'X-EBAY-C-MARKETPLACE-ID' {marketplaceId}.",
              domain: 'API_ACCOUNT',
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
                'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
              domain: 'API_ACCOUNT',
            },
            '35002': {
              category: 'APPLICATION',
              description: 'Internal error. Please wait a few minutes and try the call again.',
              domain: 'API_ACCOUNT',
            },
          },
        },
      },
    },
    security: [
      {
        api_auth: [
          'https://api.ebay.com/oauth/api_scope/sell.account',
          'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
        ],
      },
    ],
    tags: ['advertising_eligibility'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ program_types: Type.Optional(Type.String()) })),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
