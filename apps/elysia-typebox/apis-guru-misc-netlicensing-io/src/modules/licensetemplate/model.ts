import { t, type UnwrapSchema } from 'elysia'
import { NetlicensingSchema } from '../../components/schemas'

export const LicensetemplateModel = {
  listLicenseTemplatesResponse200: t.Array(NetlicensingSchema),
  createLicenseTemplateBody: t.Object({
    active: t.BooleanString({
      description:
        "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
    }),
    automatic: t.Optional(
      t.BooleanString({
        description:
          "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
      }),
    ),
    currency: t.Optional(
      t.String({
        description:
          'Specifies currency for the License price. Check data types to discover which currencies are supported.',
      }),
    ),
    hidden: t.Optional(
      t.BooleanString({
        description:
          "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
      }),
    ),
    hideLicenses: t.Optional(
      t.BooleanString({
        description:
          "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
      }),
    ),
    licenseType: t.String({
      description:
        'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
    }),
    maxSessions: t.Optional(t.String({ description: "Mandatory for 'FLOATING' License Type." })),
    name: t.String({ description: 'License Template name to create License Template object' }),
    number: t.Optional(
      t.String({
        description:
          'Unique number (across all Products of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
      }),
    ),
    price: t.Optional(
      t.Numeric({
        format: 'double',
        description:
          'Price for the License. If >0, it must always be accompanied by the currency specification.',
      }),
    ),
    productModuleNumber: t.String({
      description: 'Number of Product Module to create License Template object',
    }),
    quantity: t.Optional(
      t.String({ description: "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model." }),
    ),
    quota: t.Optional(t.String({ description: "Mandatory for 'Quota' License Model." })),
    timeVolume: t.Optional(t.String({ description: "Mandatory for 'TIMEVOLUME' License Type." })),
    timeVolumePeriod: t.Optional(t.String({ description: "For 'TIMEVOLUME' License Type." })),
  }),
  getLicenseTemplateParams: t.Object({ licenseTemplateNumber: t.String() }),
  updateLicenseTemplateParams: t.Object({ licenseTemplateNumber: t.String() }),
  updateLicenseTemplateBody: t.Object({
    active: t.Optional(
      t.BooleanString({
        description:
          "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
      }),
    ),
    automatic: t.Optional(
      t.BooleanString({
        description:
          "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
      }),
    ),
    currency: t.Optional(
      t.String({
        description:
          'Specifies currency for the License price. Check data types to discover which currencies are supported.',
      }),
    ),
    hidden: t.Optional(
      t.BooleanString({
        description:
          "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
      }),
    ),
    hideLicenses: t.Optional(
      t.BooleanString({
        description:
          "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
      }),
    ),
    licenseType: t.Optional(
      t.String({
        description:
          'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
      }),
    ),
    maxSessions: t.Optional(t.String({ description: "Mandatory for 'FLOATING' License Type." })),
    name: t.Optional(t.String({ description: 'Name for the Licensed item' })),
    number: t.Optional(t.String({ description: 'New License Template number (update).' })),
    price: t.Optional(
      t.Numeric({
        format: 'double',
        description:
          'Price for the License. If >0, it must always be accompanied by the currency specification.',
      }),
    ),
    quantity: t.Optional(
      t.String({ description: "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model." }),
    ),
    quota: t.Optional(t.String({ description: "Mandatory for 'Quota' License Model." })),
    timeVolume: t.Optional(t.String({ description: "Mandatory for 'TIMEVOLUME' License Type." })),
    timeVolumePeriod: t.Optional(t.String({ description: "For 'TIMEVOLUME' License Type." })),
  }),
  deleteLicenseTemplateParams: t.Object({ licenseTemplateNumber: t.String() }),
  deleteLicenseTemplateQuery: t.Object({ forceCascade: t.Optional(t.Boolean()) }),
} as const

export type LicensetemplateModel = {
  [k in keyof typeof LicensetemplateModel]: UnwrapSchema<(typeof LicensetemplateModel)[k]>
}
