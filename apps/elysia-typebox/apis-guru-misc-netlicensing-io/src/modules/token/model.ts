import { t, type UnwrapSchema } from 'elysia'
import { NetlicensingSchema } from '../../components/schemas'

export const TokenModel = {
  listTokensResponse200: t.Array(NetlicensingSchema),
  createTokenBody: t.Object({
    action: t.Optional(
      t.Literal('licenseeLogin', {
        description: 'For <i>type=ACTION</i> only; defines token action to be perfromed',
      }),
    ),
    apiKeyRole: t.Optional(
      t.UnionEnum(
        [
          'ROLE_APIKEY_LICENSEE',
          'ROLE_APIKEY_ANALYTICS',
          'ROLE_APIKEY_OPERATION',
          'ROLE_APIKEY_MAINTENANCE',
          'ROLE_APIKEY_ADMIN',
        ],
        {
          description:
            'For <i>tokenType=APIKEY</i> only (default: ROLE_APIKEY_LICENSEE); defines token RoleID',
          default: undefined,
        },
      ),
    ),
    cancelURL: t.Optional(
      t.String({
        description:
          'For <i>tokenType=SHOP</i> only; take customers to this URL when they cancel their checkout',
      }),
    ),
    cancelURLTitle: t.Optional(
      t.String({
        description: 'For <i>tokenType=SHOP</i> only; shop link title for cancel checkout process',
      }),
    ),
    licenseTemplateNumber: t.Optional(
      t.String({
        description:
          'For <i>tokenType=SHOP</i> only; identifies LicenseTemplate that will be assigned to the shop token',
      }),
    ),
    licenseeNumber: t.Optional(
      t.String({
        description:
          'For <i>tokenType=SHOP</i> or <i>type=ACTION</i> only (mandatory); identifies Licensee that will be assigned to the shop token',
      }),
    ),
    predefinedShoppingItem: t.Optional(
      t.String({
        description:
          'For <i>tokenType=SHOP</i> only; identifies Shopping Item name that will be shown to the customer',
      }),
    ),
    privateKey: t.Optional(
      t.String({
        description:
          'For <i>tokenType=APIKEY</i> only (optional); defines PrivateKey to be used with the validate method<br/><strong>Please Note:</strong> PrivateKey need to be provided as one line without spaces',
      }),
    ),
    productNumber: t.Optional(
      t.String({
        description:
          'For <i>tokenType=SHOP</i> only (mandatory); identifies Product that will be assigned to the shop token',
      }),
    ),
    successURL: t.Optional(
      t.String({
        description:
          'For <i>tokenType=SHOP</i> only; take customers to this URL when they finish checkout',
      }),
    ),
    successURLTitle: t.Optional(
      t.String({
        description:
          'For <i>tokenType=SHOP</i> only; shop link title for successful checkout process',
      }),
    ),
    tokenType: t.UnionEnum(['DEFAULT', 'SHOP', 'APIKEY'], {
      description: 'Token type to be generated',
      default: undefined,
    }),
    type: t.Optional(
      t.Literal('ACTION', {
        description: 'For <i>tokenType=DEFAULT</i> only; action type to be set',
      }),
    ),
  }),
  getTokenParams: t.Object({ tokenNumber: t.String() }),
  deleteTokenParams: t.Object({ tokenNumber: t.String() }),
} as const

export type TokenModel = { [k in keyof typeof TokenModel]: UnwrapSchema<(typeof TokenModel)[k]> }
