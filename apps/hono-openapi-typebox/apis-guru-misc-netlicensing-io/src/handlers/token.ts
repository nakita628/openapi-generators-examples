import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NetlicensingSchema } from '../components'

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

export const tokenHandler = new Hono()
  .get(
    '/token',
    describeRoute({
      description: 'Return a list of all tokens for the current Vendor',
      operationId: 'listTokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NetlicensingSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(NetlicensingSchema))),
            },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'List Tokens',
      tags: ['Token'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/token',
    describeRoute({
      description: "Create token by 'tokenType' and additional token parameters",
      operationId: 'createToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Create token',
      tags: ['Token'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Literal('licenseeLogin', {
              description: 'For <i>type=ACTION</i> only; defines token action to be perfromed',
            }),
          ),
          apiKeyRole: Type.Optional(
            Type.Union(
              [
                Type.Literal('ROLE_APIKEY_LICENSEE'),
                Type.Literal('ROLE_APIKEY_ANALYTICS'),
                Type.Literal('ROLE_APIKEY_OPERATION'),
                Type.Literal('ROLE_APIKEY_MAINTENANCE'),
                Type.Literal('ROLE_APIKEY_ADMIN'),
              ],
              {
                description:
                  'For <i>tokenType=APIKEY</i> only (default: ROLE_APIKEY_LICENSEE); defines token RoleID',
              },
            ),
          ),
          cancelURL: Type.Optional(
            Type.String({
              description:
                'For <i>tokenType=SHOP</i> only; take customers to this URL when they cancel their checkout',
            }),
          ),
          cancelURLTitle: Type.Optional(
            Type.String({
              description:
                'For <i>tokenType=SHOP</i> only; shop link title for cancel checkout process',
            }),
          ),
          licenseTemplateNumber: Type.Optional(
            Type.String({
              description:
                'For <i>tokenType=SHOP</i> only; identifies LicenseTemplate that will be assigned to the shop token',
            }),
          ),
          licenseeNumber: Type.Optional(
            Type.String({
              description:
                'For <i>tokenType=SHOP</i> or <i>type=ACTION</i> only (mandatory); identifies Licensee that will be assigned to the shop token',
            }),
          ),
          predefinedShoppingItem: Type.Optional(
            Type.String({
              description:
                'For <i>tokenType=SHOP</i> only; identifies Shopping Item name that will be shown to the customer',
            }),
          ),
          privateKey: Type.Optional(
            Type.String({
              description:
                'For <i>tokenType=APIKEY</i> only (optional); defines PrivateKey to be used with the validate method<br/><strong>Please Note:</strong> PrivateKey need to be provided as one line without spaces',
            }),
          ),
          productNumber: Type.Optional(
            Type.String({
              description:
                'For <i>tokenType=SHOP</i> only (mandatory); identifies Product that will be assigned to the shop token',
            }),
          ),
          successURL: Type.Optional(
            Type.String({
              description:
                'For <i>tokenType=SHOP</i> only; take customers to this URL when they finish checkout',
            }),
          ),
          successURLTitle: Type.Optional(
            Type.String({
              description:
                'For <i>tokenType=SHOP</i> only; shop link title for successful checkout process',
            }),
          ),
          tokenType: Type.Union(
            [Type.Literal('DEFAULT'), Type.Literal('SHOP'), Type.Literal('APIKEY')],
            { description: 'Token type to be generated' },
          ),
          type: Type.Optional(
            Type.Literal('ACTION', {
              description: 'For <i>tokenType=DEFAULT</i> only; action type to be set',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/token/:tokenNumber',
    describeRoute({
      description: "Return a token by 'tokenNumber'",
      operationId: 'getToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Get token',
      tags: ['Token'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenNumber: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/token/:tokenNumber',
    describeRoute({
      description: "Delete a token by 'number'",
      operationId: 'deleteToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Delete token',
      tags: ['Token'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tokenNumber: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
