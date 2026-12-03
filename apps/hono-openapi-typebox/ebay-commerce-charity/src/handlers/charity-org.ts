import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CharityOrgSchema, CharitySearchResponseSchema } from '../components'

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

export const charityOrgHandler = new Hono()
  .get(
    '/charity_org',
    describeRoute({
      description:
        'This call is used to search for supported charitable organizations. It allows users to search for a specific charitable organization, or for multiple charitable organizations, from a particular charitable domain and/or geographical region, or by using search criteria.<br /><br />The call returns paginated search results containing the charitable organizations that match the specified criteria.',
      operationId: 'getCharityOrgs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CharitySearchResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '165001': {
                category: 'REQUEST',
                description:
                  'Invalid, missing or unsupported marketplace. Please refer to documentation.',
                domain: 'API_CHARITY',
              },
              '165003': {
                category: 'REQUEST',
                description: 'The specified limit is invalid. Maximum value supported is 100.',
                domain: 'API_CHARITY',
              },
              '165004': {
                category: 'REQUEST',
                description: 'The specified offset is invalid.',
                domain: 'API_CHARITY',
              },
              '165005': {
                category: 'REQUEST',
                description: 'Please specify registration_ids OR query text for the search.',
                domain: 'API_CHARITY',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '165000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_CHARITY',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
      tags: ['charity_org'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          registration_ids: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/charity_org/:charity_org_id',
    describeRoute({
      description:
        'This call is used to retrieve detailed information about supported charitable organizations. It allows users to retrieve the details for a specific charitable organization using its charity organization ID.',
      operationId: 'getCharityOrg',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CharityOrgSchema)) },
          },
          description: 'OK',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '165001': {
                category: 'REQUEST',
                description:
                  'Invalid, missing or unsupported marketplace. Please refer to documentation.',
                domain: 'API_CHARITY',
              },
            },
          },
        },
        '404': {
          description: 'Not found',
          'x-response-codes': {
            errors: {
              '165002': {
                category: 'REQUEST',
                description: 'Charity Org Id is invalid or missing.',
                domain: 'API_CHARITY',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '165000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_CHARITY',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
      tags: ['charity_org'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ charity_org_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
