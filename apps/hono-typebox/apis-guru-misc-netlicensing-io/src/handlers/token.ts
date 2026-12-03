import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tokenHandler = new Hono()
  .get('/token', (c) => { throw new Error('Not implemented') })
  .post(
    '/token',
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/token/:tokenNumber',
    tbValidator('param', Type.Object({ tokenNumber: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/token/:tokenNumber',
    tbValidator('param', Type.Object({ tokenNumber: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
