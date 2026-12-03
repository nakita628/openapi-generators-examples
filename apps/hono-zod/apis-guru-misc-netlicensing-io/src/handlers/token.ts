import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tokenHandler = new Hono()
  .get('/token', (c) => { throw new Error('Not implemented') })
  .post(
    '/token',
    sValidator(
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
  .get('/token/:tokenNumber', sValidator('param', z.object({ tokenNumber: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/token/:tokenNumber',
    sValidator('param', z.object({ tokenNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
