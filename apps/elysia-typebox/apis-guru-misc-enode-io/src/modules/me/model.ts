import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  getMeResponse200: t.Object({
    id: t.Optional(t.String({ minLength: 1, example: '123456789-ABc' })),
    linkedVendors: t.Optional(
      t.Array(
        t.Object({
          isValid: t.Optional(
            t.Boolean({
              description:
                'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
            }),
          ),
          vendor: t.Optional(t.Unknown()),
        }),
      ),
    ),
  }),
  disconnectVendorParams: t.Object({
    vendor: t.UnionEnum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'], {
      example: 'TESLA',
      description: 'Vendor ID',
      default: undefined,
    }),
  }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
