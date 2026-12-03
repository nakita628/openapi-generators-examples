import { t, type UnwrapSchema } from 'elysia'
import { NetlicensingSchema } from '../../components/schemas'

export const LicenseeModel = {
  listLicenseesResponse200: t.Array(NetlicensingSchema),
  createLicenseeBody: t.Object({
    active: t.BooleanString({
      description:
        "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
    }),
    markedForTransfer: t.Optional(t.BooleanString({ description: 'Mark Licensee for transfer.' })),
    name: t.Optional(t.String()),
    number: t.Optional(
      t.String({
        description:
          'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
      }),
    ),
    productNumber: t.String({ description: "'productNumber' to assign new Licensee object" }),
  }),
  getLicenseeParams: t.Object({ licenseeNumber: t.String() }),
  updateLicenseeParams: t.Object({ licenseeNumber: t.String() }),
  updateLicenseeBody: t.Object({
    active: t.Optional(
      t.BooleanString({
        description:
          "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
      }),
    ),
    markedForTransfer: t.Optional(t.BooleanString({ description: 'Mark Licensee for transfer.' })),
    name: t.Optional(t.String()),
    number: t.Optional(t.String({ description: 'New Licensee number (update).' })),
  }),
  deleteLicenseeParams: t.Object({ licenseeNumber: t.String() }),
  deleteLicenseeQuery: t.Object({ forceCascade: t.Optional(t.Boolean()) }),
  transferLicensesParams: t.Object({ licenseeNumber: t.String() }),
  transferLicensesBody: t.Object({
    sourceLicenseeNumber: t.String({
      description: 'Licensee number which Licenses to be transferred',
    }),
  }),
  validateLicenseeParams: t.Object({ licenseeNumber: t.String() }),
  validateLicenseeBody: t.Object({
    action: t.Optional(
      t.UnionEnum(['checkOut', 'checkIn'], {
        description:
          "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
        default: undefined,
      }),
    ),
    licenseeName: t.Optional(
      t.String({
        description:
          'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
      }),
    ),
    nodeSecret: t.Optional(
      t.String({ description: "'Node-Locked' licensing model: specifies unique secret" }),
    ),
    productModuleNumber: t.Optional(
      t.String({ description: "'Node-Locked' licensing model: product module number" }),
    ),
    productNumber: t.Optional(
      t.String({
        description:
          "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
      }),
    ),
    sessionId: t.Optional(
      t.String({ description: "'Floating' licensing model: specifies unique session identifier" }),
    ),
  }),
} as const

export type LicenseeModel = {
  [k in keyof typeof LicenseeModel]: UnwrapSchema<(typeof LicenseeModel)[k]>
}
