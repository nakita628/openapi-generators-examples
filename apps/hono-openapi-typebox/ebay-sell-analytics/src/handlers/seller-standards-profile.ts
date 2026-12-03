import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FindSellerStandardsProfilesResponseSchema, StandardsProfileSchema } from '../components'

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

export const sellerStandardsProfileHandler = new Hono()
  .get(
    '/seller_standards_profile',
    describeRoute({
      description:
        "This call retrieves all the standards profiles for the associated seller. A standards profile is a set of eBay seller metrics and the seller's associated compliance values (either TOP_RATED, ABOVE_STANDARD, or BELOW_STANDARD). A seller's multiple profiles are distinguished by two criteria, a &quot;program&quot; and a &quot;cycle.&quot; A profile's program is one of three regions where the seller may have done business, or PROGRAM_GLOBAL to indicate all marketplaces where the seller has done business. The cycle value specifies whether the standards compliance values were determined at the last official eBay evaluation or at the time of the request.",
      operationId: 'findSellerStandardsProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FindSellerStandardsProfilesResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
      tags: ['seller_standards_profile'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/seller_standards_profile/:program/:cycle',
    describeRoute({
      description:
        "This call retrieves a single standards profile for the associated seller. A standards profile is a set of eBay seller metrics and the seller's associated compliance values (either TOP_RATED, ABOVE_STANDARD, or BELOW_STANDARD). A seller can have multiple profiles distinguished by two criteria, a &quot;program&quot; and a &quot;cycle.&quot; A profile's program is one of three regions where the seller may have done business, or PROGRAM_GLOBAL to indicate all marketplaces where the seller has done business. The cycle value specifies whether the standards compliance values were determined at the last official eBay evaluation (CURRENT) or at the time of the request (PROJECTED). Both cycle and a program values are required URI parameters for this method.",
      operationId: 'getSellerStandardsProfile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StandardsProfileSchema)) },
          },
          description: 'Success',
        },
        '204': { description: 'No content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '53100': {
                category: 'REQUEST',
                description: 'Program Id cannot be empty.',
                domain: 'API_ANALYTICS',
              },
              '53105': {
                category: 'REQUEST',
                description: 'Invalid program Id {programId}',
                domain: 'API_ANALYTICS',
              },
              '53110': {
                category: 'REQUEST',
                description: 'Cycle Id cannot be empty.',
                domain: 'API_ANALYTICS',
              },
              '53115': {
                category: 'REQUEST',
                description: 'Invalid cycle Id {cycleId}',
                domain: 'API_ANALYTICS',
              },
            },
          },
        },
        '404': { description: 'Resource not found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '53120': {
                category: 'APPLICATION',
                description:
                  'Internal server error. Wait a few minutes and try the call again. If error persists contact the eBay Developer Program.',
                domain: 'API_ANALYTICS',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
      tags: ['seller_standards_profile'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ cycle: Type.String(), program: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
