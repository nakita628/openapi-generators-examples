import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SellingPrivilegesSchema } from '../components'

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

export const privilegeHandler = new Hono().get(
  '/privilege',
  describeRoute({
    description:
      "This method retrieves the seller's current set of privileges, including whether or not the seller's eBay registration has been completed, as well as the details of their site-wide <b>sellingLimt</b> (the amount and quantity they can sell on a given day).",
    operationId: 'getPrivileges',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SellingPrivilegesSchema)) },
        },
        description: 'Success',
      },
      '400': { description: 'Bad Request' },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '20500': {
              category: 'APPLICATION',
              description: 'System error.',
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
    tags: ['privilege'],
  }),
  (c) => { throw new Error('Not implemented') },
)
