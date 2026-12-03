import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

export const tokenHandler = new Hono()
  .get(
    '/token',
    describeRoute({
      description: 'Return a list of all tokens for the current Vendor',
      operationId: 'listTokens',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(NetlicensingSchema)) },
            'application/xml': { schema: resolver(z.array(NetlicensingSchema)) },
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
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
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
      z.object({
        action: z
          .literal('licenseeLogin')
          .meta({
            description: 'For <i>type=ACTION</i> only; defines token action to be perfromed',
          })
          .exactOptional(),
        apiKeyRole: z
          .enum([
            'ROLE_APIKEY_LICENSEE',
            'ROLE_APIKEY_ANALYTICS',
            'ROLE_APIKEY_OPERATION',
            'ROLE_APIKEY_MAINTENANCE',
            'ROLE_APIKEY_ADMIN',
          ])
          .meta({
            description:
              'For <i>tokenType=APIKEY</i> only (default: ROLE_APIKEY_LICENSEE); defines token RoleID',
          })
          .exactOptional(),
        cancelURL: z
          .string()
          .meta({
            description:
              'For <i>tokenType=SHOP</i> only; take customers to this URL when they cancel their checkout',
          })
          .exactOptional(),
        cancelURLTitle: z
          .string()
          .meta({
            description:
              'For <i>tokenType=SHOP</i> only; shop link title for cancel checkout process',
          })
          .exactOptional(),
        licenseTemplateNumber: z
          .string()
          .meta({
            description:
              'For <i>tokenType=SHOP</i> only; identifies LicenseTemplate that will be assigned to the shop token',
          })
          .exactOptional(),
        licenseeNumber: z
          .string()
          .meta({
            description:
              'For <i>tokenType=SHOP</i> or <i>type=ACTION</i> only (mandatory); identifies Licensee that will be assigned to the shop token',
          })
          .exactOptional(),
        predefinedShoppingItem: z
          .string()
          .meta({
            description:
              'For <i>tokenType=SHOP</i> only; identifies Shopping Item name that will be shown to the customer',
          })
          .exactOptional(),
        privateKey: z
          .string()
          .meta({
            description:
              'For <i>tokenType=APIKEY</i> only (optional); defines PrivateKey to be used with the validate method<br/><strong>Please Note:</strong> PrivateKey need to be provided as one line without spaces',
          })
          .exactOptional(),
        productNumber: z
          .string()
          .meta({
            description:
              'For <i>tokenType=SHOP</i> only (mandatory); identifies Product that will be assigned to the shop token',
          })
          .exactOptional(),
        successURL: z
          .string()
          .meta({
            description:
              'For <i>tokenType=SHOP</i> only; take customers to this URL when they finish checkout',
          })
          .exactOptional(),
        successURLTitle: z
          .string()
          .meta({
            description:
              'For <i>tokenType=SHOP</i> only; shop link title for successful checkout process',
          })
          .exactOptional(),
        tokenType: z
          .enum(['DEFAULT', 'SHOP', 'APIKEY'])
          .meta({ description: 'Token type to be generated' }),
        type: z
          .literal('ACTION')
          .meta({ description: 'For <i>tokenType=DEFAULT</i> only; action type to be set' })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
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
    validator('param', z.object({ tokenNumber: z.string() })),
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
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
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
    validator('param', z.object({ tokenNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
