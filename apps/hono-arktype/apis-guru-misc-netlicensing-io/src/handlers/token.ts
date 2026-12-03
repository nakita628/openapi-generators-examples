import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tokenHandler = new Hono()
  .get('/token', (c) => { throw new Error('Not implemented') })
  .post(
    '/token',
    sValidator(
      'form',
      type({
        'action?': type("'licenseeLogin'").describe(
          'For <i>type=ACTION</i> only; defines token action to be perfromed',
        ),
        'apiKeyRole?': type(
          "'ROLE_APIKEY_LICENSEE' | 'ROLE_APIKEY_ANALYTICS' | 'ROLE_APIKEY_OPERATION' | 'ROLE_APIKEY_MAINTENANCE' | 'ROLE_APIKEY_ADMIN'",
        ).describe(
          'For <i>tokenType=APIKEY</i> only (default: ROLE_APIKEY_LICENSEE); defines token RoleID',
        ),
        'cancelURL?': type('string').describe(
          'For <i>tokenType=SHOP</i> only; take customers to this URL when they cancel their checkout',
        ),
        'cancelURLTitle?': type('string').describe(
          'For <i>tokenType=SHOP</i> only; shop link title for cancel checkout process',
        ),
        'licenseTemplateNumber?': type('string').describe(
          'For <i>tokenType=SHOP</i> only; identifies LicenseTemplate that will be assigned to the shop token',
        ),
        'licenseeNumber?': type('string').describe(
          'For <i>tokenType=SHOP</i> or <i>type=ACTION</i> only (mandatory); identifies Licensee that will be assigned to the shop token',
        ),
        'predefinedShoppingItem?': type('string').describe(
          'For <i>tokenType=SHOP</i> only; identifies Shopping Item name that will be shown to the customer',
        ),
        'privateKey?': type('string').describe(
          'For <i>tokenType=APIKEY</i> only (optional); defines PrivateKey to be used with the validate method<br/><strong>Please Note:</strong> PrivateKey need to be provided as one line without spaces',
        ),
        'productNumber?': type('string').describe(
          'For <i>tokenType=SHOP</i> only (mandatory); identifies Product that will be assigned to the shop token',
        ),
        'successURL?': type('string').describe(
          'For <i>tokenType=SHOP</i> only; take customers to this URL when they finish checkout',
        ),
        'successURLTitle?': type('string').describe(
          'For <i>tokenType=SHOP</i> only; shop link title for successful checkout process',
        ),
        tokenType: type("'DEFAULT' | 'SHOP' | 'APIKEY'").describe('Token type to be generated'),
        'type?': type("'ACTION'").describe(
          'For <i>tokenType=DEFAULT</i> only; action type to be set',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/token/:tokenNumber', sValidator('param', type({ tokenNumber: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/token/:tokenNumber', sValidator('param', type({ tokenNumber: 'string' })), (c) => { throw new Error('Not implemented') })
