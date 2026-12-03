import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(NetlicensingSchema)) },
            'application/xml': { schema: resolver(v.array(NetlicensingSchema)) },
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
      v.object({
        action: v.optional(
          v.pipe(
            v.literal('licenseeLogin'),
            v.description('For <i>type=ACTION</i> only; defines token action to be perfromed'),
          ),
        ),
        apiKeyRole: v.optional(
          v.pipe(
            v.picklist([
              'ROLE_APIKEY_LICENSEE',
              'ROLE_APIKEY_ANALYTICS',
              'ROLE_APIKEY_OPERATION',
              'ROLE_APIKEY_MAINTENANCE',
              'ROLE_APIKEY_ADMIN',
            ]),
            v.description(
              'For <i>tokenType=APIKEY</i> only (default: ROLE_APIKEY_LICENSEE); defines token RoleID',
            ),
          ),
        ),
        cancelURL: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For <i>tokenType=SHOP</i> only; take customers to this URL when they cancel their checkout',
            ),
          ),
        ),
        cancelURLTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For <i>tokenType=SHOP</i> only; shop link title for cancel checkout process',
            ),
          ),
        ),
        licenseTemplateNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For <i>tokenType=SHOP</i> only; identifies LicenseTemplate that will be assigned to the shop token',
            ),
          ),
        ),
        licenseeNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For <i>tokenType=SHOP</i> or <i>type=ACTION</i> only (mandatory); identifies Licensee that will be assigned to the shop token',
            ),
          ),
        ),
        predefinedShoppingItem: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For <i>tokenType=SHOP</i> only; identifies Shopping Item name that will be shown to the customer',
            ),
          ),
        ),
        privateKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For <i>tokenType=APIKEY</i> only (optional); defines PrivateKey to be used with the validate method<br/><strong>Please Note:</strong> PrivateKey need to be provided as one line without spaces',
            ),
          ),
        ),
        productNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For <i>tokenType=SHOP</i> only (mandatory); identifies Product that will be assigned to the shop token',
            ),
          ),
        ),
        successURL: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For <i>tokenType=SHOP</i> only; take customers to this URL when they finish checkout',
            ),
          ),
        ),
        successURLTitle: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'For <i>tokenType=SHOP</i> only; shop link title for successful checkout process',
            ),
          ),
        ),
        tokenType: v.pipe(
          v.picklist(['DEFAULT', 'SHOP', 'APIKEY']),
          v.description('Token type to be generated'),
        ),
        type: v.optional(
          v.pipe(
            v.literal('ACTION'),
            v.description('For <i>tokenType=DEFAULT</i> only; action type to be set'),
          ),
        ),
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
    validator('param', v.object({ tokenNumber: v.string() })),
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
    validator('param', v.object({ tokenNumber: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
