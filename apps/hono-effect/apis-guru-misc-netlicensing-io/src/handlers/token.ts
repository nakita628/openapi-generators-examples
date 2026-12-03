import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const tokenHandler = new Hono()
  .get('/token', (c) => { throw new Error('Not implemented') })
  .post(
    '/token',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literal('licenseeLogin').annotate({
              description: 'For <i>type=ACTION</i> only; defines token action to be perfromed',
            }),
          ),
          apiKeyRole: Schema.optionalKey(
            Schema.Literals([
              'ROLE_APIKEY_LICENSEE',
              'ROLE_APIKEY_ANALYTICS',
              'ROLE_APIKEY_OPERATION',
              'ROLE_APIKEY_MAINTENANCE',
              'ROLE_APIKEY_ADMIN',
            ]).annotate({
              description:
                'For <i>tokenType=APIKEY</i> only (default: ROLE_APIKEY_LICENSEE); defines token RoleID',
            }),
          ),
          cancelURL: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For <i>tokenType=SHOP</i> only; take customers to this URL when they cancel their checkout',
            }),
          ),
          cancelURLTitle: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For <i>tokenType=SHOP</i> only; shop link title for cancel checkout process',
            }),
          ),
          licenseTemplateNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For <i>tokenType=SHOP</i> only; identifies LicenseTemplate that will be assigned to the shop token',
            }),
          ),
          licenseeNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For <i>tokenType=SHOP</i> or <i>type=ACTION</i> only (mandatory); identifies Licensee that will be assigned to the shop token',
            }),
          ),
          predefinedShoppingItem: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For <i>tokenType=SHOP</i> only; identifies Shopping Item name that will be shown to the customer',
            }),
          ),
          privateKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For <i>tokenType=APIKEY</i> only (optional); defines PrivateKey to be used with the validate method<br/><strong>Please Note:</strong> PrivateKey need to be provided as one line without spaces',
            }),
          ),
          productNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For <i>tokenType=SHOP</i> only (mandatory); identifies Product that will be assigned to the shop token',
            }),
          ),
          successURL: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For <i>tokenType=SHOP</i> only; take customers to this URL when they finish checkout',
            }),
          ),
          successURLTitle: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For <i>tokenType=SHOP</i> only; shop link title for successful checkout process',
            }),
          ),
          tokenType: Schema.Literals(['DEFAULT', 'SHOP', 'APIKEY']).annotate({
            description: 'Token type to be generated',
          }),
          type: Schema.optionalKey(
            Schema.Literal('ACTION').annotate({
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenNumber: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/token/:tokenNumber',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tokenNumber: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
