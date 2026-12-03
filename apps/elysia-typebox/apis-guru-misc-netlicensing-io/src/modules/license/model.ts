import { t, type UnwrapSchema } from 'elysia'
import { NetlicensingSchema } from '../../components/schemas'

export const LicenseModel = {
  listLicensesResponse200: t.Array(NetlicensingSchema),
  createLicenseBody: t.Object({
    active: t.BooleanString(),
    currency: t.Optional(
      t.String({
        description:
          'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
      }),
    ),
    hidden: t.Optional(
      t.BooleanString({
        description:
          "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
      }),
    ),
    licenseTemplateNumber: t.String(),
    licenseeNumber: t.String(),
    name: t.Optional(
      t.String({
        description:
          'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
      }),
    ),
    number: t.Optional(t.String()),
    parentfeature: t.Optional(
      t.String({
        description: "Mandatory for 'TIMEVOLUME' License Type and 'RENTAL' licensing model",
      }),
    ),
    price: t.Optional(
      t.Numeric({
        format: 'double',
        description:
          'Price for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
      }),
    ),
    quantity: t.Optional(t.String({ description: "Mandatory for 'Pay-per-Use' License Model." })),
    startDate: t.Optional(t.Date({ description: "Mandatory for 'TIMEVOLUME' License Type." })),
    timeVolume: t.Optional(t.String({ description: "Mandatory for 'TIMEVOLUME' License Type." })),
    timeVolumePeriod: t.Optional(t.String({ description: "For 'TIMEVOLUME' License Type." })),
    usedQuantity: t.Optional(
      t.String({ description: "Mandatory for 'Pay-per-Use' License Model." }),
    ),
  }),
  getLicenseParams: t.Object({ licenseNumber: t.String() }),
  updateLicenseParams: t.Object({ licenseNumber: t.String() }),
  updateLicenseBody: t.Object({
    active: t.Optional(t.BooleanString()),
    currency: t.Optional(
      t.String({
        description:
          'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
      }),
    ),
    hidden: t.Optional(
      t.BooleanString({
        description:
          "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
      }),
    ),
    number: t.Optional(
      t.String({
        description:
          'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
      }),
    ),
    parentfeature: t.Optional(t.String()),
    price: t.Optional(
      t.Numeric({
        format: 'double',
        description:
          'Price for the License. If > 0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
      }),
    ),
    quantity: t.Optional(t.String({ description: "Mandatory for 'Pay-per-Use' License Model." })),
    startDate: t.Optional(t.Date({ description: "For 'TIMEVOLUME' License type" })),
    timeVolume: t.Optional(t.String({ description: "Mandatory for 'TIMEVOLUME' License Type." })),
    timeVolumePeriod: t.Optional(t.String({ description: "For 'TIMEVOLUME' License Type." })),
    usedQuantity: t.Optional(
      t.String({ description: "Mandatory for 'Pay-per-Use' License Model." }),
    ),
  }),
  deleteLicenseParams: t.Object({ licenseNumber: t.String() }),
} as const

export type LicenseModel = {
  [k in keyof typeof LicenseModel]: UnwrapSchema<(typeof LicenseModel)[k]>
}
