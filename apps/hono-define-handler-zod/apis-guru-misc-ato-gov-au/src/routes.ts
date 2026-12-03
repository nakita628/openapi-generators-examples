import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceIdSchema = z
  .string()
  .max(36)
  .meta({
    description: 'The resource ID. Defaults to UUID v4',
    examples: ['123e4567-e89b-12d3-a456-426655440000'],
  })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const AddressIdSchema = z.intersection(ResourceIdSchema, z.string())

export type AddressId = z.infer<typeof AddressIdSchema>

export const AddressSchema = z
  .object({
    city: z
      .string()
      .meta({ description: 'The city.', examples: ['Canberra'] })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'The country.', examples: ['Australia'] })
      .exactOptional(),
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    id: AddressIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    line1: z
      .string()
      .meta({ description: 'The address line 1.', examples: ['Level 7'] })
      .exactOptional(),
    line2: z
      .string()
      .meta({ description: 'The address line 2.', examples: ['21 Genge Street'] })
      .exactOptional(),
    line3: z
      .string()
      .meta({ description: 'The address line 3.', examples: [''] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The address name.', examples: ['Kembery Building'] })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'The postal code.', examples: ['2601'] })
      .exactOptional(),
    suburb: z
      .string()
      .meta({ description: 'The suburb.', examples: ['Civic'] })
      .exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The Address resource.' })

export type Address = z.infer<typeof AddressSchema>

export const TypeSchema = z
  .object({
    description: z.string().meta({ description: 'The scheme value description.' }).exactOptional(),
    id: ResourceIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    name: z.string().meta({ description: 'The scheme value.' }).exactOptional(),
  })
  .meta({ description: 'The Type resource.' })

export type Type = z.infer<typeof TypeSchema>

export const AddressTypeSchema = z.intersection(TypeSchema, z.object({}))

export type AddressType = z.infer<typeof AddressTypeSchema>

export const BusinessNameSchema = z
  .object({
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    id: ResourceIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    lifecycleState: z
      .enum(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended'])
      .default('Pending Approval')
      .meta({ description: "The business name's lifecycle state." })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The business name.', examples: ['XYZ Technology Ventures'] })
      .exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The Business Name resource.' })

export type BusinessName = z.infer<typeof BusinessNameSchema>

export const BusinessNameLifecycleStateSchema = z.intersection(TypeSchema, z.object({}))

export type BusinessNameLifecycleState = z.infer<typeof BusinessNameLifecycleStateSchema>

export const ElectronicAddressSchema = z
  .object({
    areaCode: z
      .string()
      .meta({ description: 'The area code, for example, "02".', examples: ['02'] })
      .exactOptional(),
    countryPrefix: z
      .string()
      .meta({ description: 'The country prefix, for example, "61".', examples: ['61'] })
      .exactOptional(),
    electronicAddressType: z
      .enum(['Email', 'Fax', 'Landline', 'Mobile', 'Website'])
      .default('Landline')
      .meta({ description: 'The electronic address type.' })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'The email address, for example, "robert.ferguson@ato.gov.au".',
        examples: [''],
      })
      .exactOptional(),
    extension: z
      .string()
      .meta({ description: 'The extension number, for example, "4453".', examples: [''] })
      .exactOptional(),
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    id: AddressIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    number: z
      .string()
      .meta({ description: 'The number, for example, "62164453".', examples: ['62164453'] })
      .exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The website address, for example, "https://ato.gov.au".',
        examples: [''],
      })
      .exactOptional(),
  })
  .meta({ description: 'The Electronic Address resource.' })

export type ElectronicAddress = z.infer<typeof ElectronicAddressSchema>

export const ElectronicAddressTypeSchema = z.intersection(TypeSchema, z.object({}))

export type ElectronicAddressType = z.infer<typeof ElectronicAddressTypeSchema>

export const ErrorDetailsSchema = z.object({
  code: z
    .string()
    .meta({ description: 'The error code.', examples: ['NullValue'] })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'The error message.', examples: ['Family name must not be null'] })
    .exactOptional(),
  target: z
    .string()
    .meta({ description: 'The error target.', examples: ['familyName'] })
    .exactOptional(),
})

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const FailedPreconditionSchema = z.object({
  code: z
    .string()
    .meta({ description: 'The error code.', examples: ['400'] })
    .exactOptional(),
  details: z.array(ErrorDetailsSchema).exactOptional(),
  message: z
    .string()
    .meta({
      description: 'The error message.',
      examples: ['Request can not be executed in the current system state'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The error status.', examples: ['FAILED_PRECONDITION'] })
    .exactOptional(),
})

export type FailedPrecondition = z.infer<typeof FailedPreconditionSchema>

export const GenderSchema = z
  .object({
    gender: z.string().meta({ description: 'The gender.' }).exactOptional(),
    id: ResourceIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'The Gender resource.' })

export type Gender = z.infer<typeof GenderSchema>

export const IndividualAddressSchema = z.intersection(
  AddressSchema,
  z.object({
    addressType: z
      .enum(['Mailing', 'Principal Place of Business', 'Principal Place of Residence'])
      .default('Principal Place of Residence')
      .meta({ description: 'The address type.' })
      .exactOptional(),
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  }),
)

export type IndividualAddress = z.infer<typeof IndividualAddressSchema>

export const PartyIdSchema = z.intersection(ResourceIdSchema, z.string())

export type PartyId = z.infer<typeof PartyIdSchema>

export const IndividualNameSchema = z
  .object({
    direction: z
      .enum(['left-to-right', 'right-to-left'])
      .default('left-to-right')
      .meta({ description: "The direction used to render the individual's name." })
      .exactOptional(),
    familyName: z
      .string()
      .meta({ description: "The individual's family name.", examples: ['Ferguson'] })
      .exactOptional(),
    formalSalutation: z
      .string()
      .meta({
        description: 'The individual\'s formal salutation, for example, "Mr William Smith".',
        examples: ['Mr Robert Ferguson'],
      })
      .exactOptional(),
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    givenName: z
      .string()
      .meta({ description: "The individual's given name.", examples: ['Robert'] })
      .exactOptional(),
    id: ResourceIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    informalSalutation: z
      .string()
      .meta({
        description: 'The individual\'s informal salutation, for example, "Bill".',
        examples: ['Rob'],
      })
      .exactOptional(),
    middleName: z
      .string()
      .meta({ description: "The individual's middle name.", examples: ['James'] })
      .exactOptional(),
    namePrefix: z
      .enum(['Mr', 'Ms'])
      .default('Mr')
      .meta({ description: "The individual's name prefix." })
      .exactOptional(),
    nameSuffix: z
      .string()
      .meta({
        description: 'The individual\'s name suffix, for example, "Jr" or "Sr".',
        examples: [''],
      })
      .exactOptional(),
    nameType: z
      .enum(['Alias', 'Principal Name'])
      .default('Principal Name')
      .meta({ description: 'The name type.' })
      .exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The Individual Name resource.' })

export type IndividualName = z.infer<typeof IndividualNameSchema>

export const IndividualSchema = z
  .object({
    addresses: z.array(IndividualAddressSchema).exactOptional(),
    dateOfBirth: z.iso
      .date()
      .meta({
        description:
          "The individual's date of birth, for example, `1979-01-13` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
        examples: ['1979-01-13'],
      }),
    electronicAddresses: z.array(ElectronicAddressSchema).exactOptional(),
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    gender: z
      .enum(['Female', 'Male', 'Not Applicable', 'Not Known'])
      .default('Male')
      .meta({ description: "The individual's gender." })
      .exactOptional(),
    id: PartyIdSchema.meta({
      description: "The party's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    names: z.array(IndividualNameSchema).exactOptional(),
    placeOfBirth: z
      .string()
      .meta({
        description: "The individual's place of birth, for example, `Tamworth`.",
        examples: ['Tamworth'],
      }),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The Individual resource.' })

export type Individual = z.infer<typeof IndividualSchema>

export const InvalidArgumentSchema = z.object({
  code: z
    .string()
    .meta({ description: 'The error code.', examples: ['400'] })
    .exactOptional(),
  details: z.array(ErrorDetailsSchema).exactOptional(),
  message: z
    .string()
    .meta({
      description: 'The error message.',
      examples: ['The client specified an invalid argument'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The error status.', examples: ['INVALID_ARGUMENT'] })
    .exactOptional(),
})

export type InvalidArgument = z.infer<typeof InvalidArgumentSchema>

export const LegalEntityTypeSchema = z.intersection(TypeSchema, z.object({}))

export type LegalEntityType = z.infer<typeof LegalEntityTypeSchema>

export const LicenseSchema = z
  .object({
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    id: ResourceIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    licenseType: z
      .enum(['Australian Financial Services License', 'License 2B'])
      .default('Australian Financial Services License')
      .meta({ description: 'The license type.' })
      .exactOptional(),
    lifecycleState: z
      .enum(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended'])
      .default('Pending Approval')
      .meta({ description: "The business name's lifecycle state." })
      .exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The License resource.' })

export type License = z.infer<typeof LicenseSchema>

export const LicenseLifecycleStateSchema = z.intersection(TypeSchema, z.object({}))

export type LicenseLifecycleState = z.infer<typeof LicenseLifecycleStateSchema>

export const LicenseTypeSchema = z.intersection(TypeSchema, z.object({}))

export type LicenseType = z.infer<typeof LicenseTypeSchema>

export const NameDirectionSchema = z.intersection(TypeSchema, z.object({}))

export type NameDirection = z.infer<typeof NameDirectionSchema>

export const NamePrefixSchema = z.intersection(TypeSchema, z.object({}))

export type NamePrefix = z.infer<typeof NamePrefixSchema>

export const NameTypeSchema = z.intersection(TypeSchema, z.object({}))

export type NameType = z.infer<typeof NameTypeSchema>

export const NotFoundSchema = z.object({
  code: z
    .string()
    .meta({ description: 'The error code.', examples: ['404'] })
    .exactOptional(),
  details: z.array(ErrorDetailsSchema).exactOptional(),
  message: z
    .string()
    .meta({ description: 'The error message.', examples: ['The specified resource was not found'] })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The error status.', examples: ['NOT_FOUND'] })
    .exactOptional(),
})

export type NotFound = z.infer<typeof NotFoundSchema>

export const OrganisationAddressSchema = z.intersection(
  AddressSchema,
  z.object({
    addressType: z
      .enum(['Mailing', 'Principal Place of Business'])
      .default('Principal Place of Business')
      .meta({ description: 'The address type.' })
      .exactOptional(),
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  }),
)

export type OrganisationAddress = z.infer<typeof OrganisationAddressSchema>

export const OrganisationNameSchema = z
  .object({
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1928-03-03T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    id: ResourceIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: "The organisation's name.", examples: ['321 Technology Ventures'] })
      .exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The Organisation Name resource.' })

export type OrganisationName = z.infer<typeof OrganisationNameSchema>

export const RegisteredIdentifierSchema = z
  .object({
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    id: ResourceIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    identifier: z
      .string()
      .meta({ description: 'The registered identifier.', examples: ['123456789'] })
      .exactOptional(),
    identifierType: z
      .enum(['ACN', 'ABN'])
      .default('ACN')
      .meta({ description: 'The registered identifier type.' })
      .exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The Registered Identifier resource.' })

export type RegisteredIdentifier = z.infer<typeof RegisteredIdentifierSchema>

export const OrganisationSchema = z
  .object({
    addresses: z.array(OrganisationAddressSchema).exactOptional(),
    electronicAddresses: z.array(ElectronicAddressSchema).exactOptional(),
    establishmentDate: z.iso
      .date()
      .meta({
        description:
          "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
        examples: ['1928-03-03'],
      }),
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    id: PartyIdSchema.meta({
      description: "The party's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    legalEntityType: z
      .enum(['Company', 'Partnership', 'Trust', 'Joint Venture'])
      .default('Company')
      .meta({ description: "The organisation's legal entity type." }),
    names: z.array(OrganisationNameSchema).exactOptional(),
    registeredIdentifiers: z.array(RegisteredIdentifierSchema).exactOptional(),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The Organisation resource.' })

export type Organisation = z.infer<typeof OrganisationSchema>

export const RoleIdSchema = z.intersection(ResourceIdSchema, z.string())

export type RoleId = z.infer<typeof RoleIdSchema>

export const PartyRoleSchema = z
  .object({
    fromDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['2016-01-13T09:05:06+10:00'],
        readOnly: true,
      })
      .exactOptional(),
    id: RoleIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    partyRoleType: z
      .enum(['Director', 'Employee', 'Member', 'Partner', 'Trustee'])
      .default('Employee')
      .meta({ description: "The party's role type." })
      .exactOptional(),
    relatedPartyId: PartyIdSchema.meta({ description: "The related party's unique identifier." }),
    relatedPartyRoleType: z
      .enum(['Association', 'Company', 'Employer', 'Organisation', 'Partnership', 'Trust'])
      .default('Employer')
      .meta({ description: "The related party's role type." })
      .exactOptional(),
    relationshipType: z
      .enum(['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship'])
      .default('Employment')
      .meta({ description: 'The relationship type.' }),
    toDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The Party Role resource.' })

export type PartyRole = z.infer<typeof PartyRoleSchema>

export const PermissionDeniedSchema = z.object({
  code: z
    .string()
    .meta({ description: 'The error code.', examples: ['403'] })
    .exactOptional(),
  details: z.array(ErrorDetailsSchema).exactOptional(),
  message: z
    .string()
    .meta({
      description: 'The error message.',
      examples: ['The client does not have sufficient permission'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The error status.', examples: ['PERMISSION_DENIED'] })
    .exactOptional(),
})

export type PermissionDenied = z.infer<typeof PermissionDeniedSchema>

export const RegisteredIdentifierTypeSchema = z.intersection(TypeSchema, z.object({}))

export type RegisteredIdentifierType = z.infer<typeof RegisteredIdentifierTypeSchema>

export const RoleSchema = z
  .object({
    id: ResourceIdSchema.meta({
      description: "The resource's unique identifier.",
      readOnly: true,
    }).exactOptional(),
    reciprocalRole: z.string().meta({ description: 'The reciprocal role name.' }).exactOptional(),
    reciprocalRoleDescription: z
      .string()
      .meta({ description: 'The reciprocal role description.' })
      .exactOptional(),
    relationship: z.string().meta({ description: 'The relationship name.' }).exactOptional(),
    role: z.string().meta({ description: 'The role name.' }).exactOptional(),
    roleDescription: z.string().meta({ description: 'The role description.' }).exactOptional(),
  })
  .meta({ description: 'The Role Type resource.' })

export type Role = z.infer<typeof RoleSchema>

export const UnauthenticatedSchema = z.object({
  code: z
    .string()
    .meta({ description: 'The error code.', examples: ['401'] })
    .exactOptional(),
  details: ErrorDetailsSchema.exactOptional(),
  message: z
    .string()
    .meta({
      description: 'The error message.',
      examples: ['Request not authenticated due to missing, invalid, or expired token'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The error status.', examples: ['UNAUTHENTICATED'] })
    .exactOptional(),
})

export type Unauthenticated = z.infer<typeof UnauthenticatedSchema>

export const AddressIdParamsSchema = z.string()
export const ApiKeyParamsSchema = z.string()
export const DateOfBirthParamsSchema = z.string()
export const IdentifierParamsSchema = z.string()
export const PartyIdParamsSchema = z.string()
export const PlaceOfBirthParamsSchema = z.string()
export const ProductIdParamsSchema = z.string()
export const RegisteredIdentifierParamsSchema = z.string()
export const RoleIdParamsSchema = z.string()

export const LicenseRequestBody = {
  content: { 'application/json': { schema: LicenseSchema } },
  description: 'License resource',
  required: true,
}
export const IndividualRequestBody = {
  content: { 'application/json': { schema: IndividualSchema } },
  description: 'Individual resource',
  required: true,
}
export const AddressRequestBody = {
  content: { 'application/json': { schema: AddressSchema } },
  description: 'Address resource',
  required: true,
}
export const BusinessNameRequestBody = {
  content: { 'application/json': { schema: BusinessNameSchema } },
  description: 'Business Name resource',
  required: true,
}
export const ElectronicAddressRequestBody = {
  content: { 'application/json': { schema: ElectronicAddressSchema } },
  description: 'Electronic Address resource',
  required: true,
}
export const PartyRoleRequestBody = {
  content: { 'application/json': { schema: PartyRoleSchema } },
  description: 'Role resource',
  required: true,
}
export const OrganisationRequestBody = {
  content: { 'application/json': { schema: OrganisationSchema } },
  description: 'Organisation resource',
  required: true,
}

export const FailedPreconditionResponse = {
  description: 'Request can not be executed in the current system state',
  content: { 'application/json': { schema: FailedPreconditionSchema } },
}
export const InvalidArgumentResponse = {
  description: 'The client specified an invalid argument',
  content: { 'application/json': { schema: InvalidArgumentSchema } },
}
export const NotFoundResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: NotFoundSchema } },
}
export const PermissionDeniedResponse = {
  description: 'The client does not have sufficient permission',
  content: { 'application/json': { schema: PermissionDeniedSchema } },
}
export const UnauthenticatedResponse = {
  description: 'Request not authenticated due to missing, invalid, or expired token',
  content: { 'application/json': { schema: UnauthenticatedSchema } },
}

export const getBusinessNamesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(BusinessNameSchema),
})

export const getClassificationsAddressTypesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(AddressTypeSchema).meta({
    examples: [
      [
        {
          description:
            'The address at which an individual or organisation receives letters or packages.',
          id: '123e4567-e89b-12d3-a456-426655440001',
          name: 'Mailing',
        },
        {
          description: 'The main location where work is conducted.',
          id: '123e4567-e89b-12d3-a456-426655440002',
          name: 'Principal Place of Business',
        },
      ],
    ],
  }),
})

export const getClassificationsBusinessNameLifecycleStatesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(BusinessNameLifecycleStateSchema).meta({
    examples: [
      [
        {
          description: 'The Business Name has been approved.',
          id: '123e4567-e89b-12d3-a456-426655440001',
          name: 'Approved',
        },
        {
          description: 'The Business Name has expired.',
          id: '123e4567-e89b-12d3-a456-426655440002',
          name: 'Expired',
        },
        {
          description: 'The Business Name has been issued.',
          id: '123e4567-e89b-12d3-a456-426655440003',
          name: 'Issued',
        },
        {
          description: 'The Business Name is pending approval.',
          id: '123e4567-e89b-12d3-a456-426655440004',
          name: 'Pending Approval',
        },
        {
          description: 'The Business Name has been suspended.',
          id: '123e4567-e89b-12d3-a456-426655440005',
          name: 'Suspended',
        },
      ],
    ],
  }),
})

export const getClassificationsElectronicAddressTypesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(ElectronicAddressTypeSchema).meta({
    examples: [
      [
        {
          description: 'An address used to send and receive emails.',
          id: '123e4567-e89b-12d3-a456-426655440001',
          name: 'Email',
        },
        {
          description: 'A number used to send and receive faxes.',
          id: '123e4567-e89b-12d3-a456-426655440002',
          name: 'Fax',
        },
      ],
    ],
  }),
})

export const getClassificationsGendersHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(GenderSchema).meta({
    examples: [
      [
        { gender: 'Not Known', id: '123e4567-e89b-12d3-a456-426655440001' },
        { gender: 'Male', id: '123e4567-e89b-12d3-a456-426655440002' },
        { gender: 'Female', id: '123e4567-e89b-12d3-a456-426655440003' },
        { gender: 'Not Applicable', id: '123e4567-e89b-12d3-a456-426655440004' },
      ],
    ],
  }),
})

export const getClassificationsLegalEntityTypesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(LegalEntityTypeSchema).meta({
    examples: [
      [
        {
          description:
            "If you operate as a sole trader, you're responsible for all aspects of the business, including any debts the business incurs.",
          id: '123e4567-e89b-12d3-a456-426655440001',
          name: 'Sole Trader',
        },
        {
          description:
            'A partnership is two or more individuals or organisations who do business as partners or receive income jointly.',
          id: '123e4567-e89b-12d3-a456-426655440002',
          name: 'Partnership',
        },
        {
          description:
            'A joint venture is two or more people or entities who join to do business together for a particular purpose, usually a single project, rather than as an ongoing business.',
          id: '123e4567-e89b-12d3-a456-426655440003',
          name: 'Joint Venture',
        },
        {
          description:
            'A company is a separate legal entity. This means it has the same rights as a natural person and can incur debt, sue and be sued.',
          id: '123e4567-e89b-12d3-a456-426655440004',
          name: 'Company',
        },
        {
          description:
            'A trust is an obligation imposed on a person – the trustee – to hold property or assets (e.g. business assets) for the benefit of others (known as beneficiaries).',
          id: '123e4567-e89b-12d3-a456-426655440005',
          name: 'Trust',
        },
      ],
    ],
  }),
})

export const getClassificationsLicenseLifecycleStatesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(LicenseLifecycleStateSchema).meta({
    examples: [
      [
        {
          description: 'The License has been approved.',
          id: '123e4567-e89b-12d3-a456-426655440001',
          name: 'Approved',
        },
        {
          description: 'The License has expired.',
          id: '123e4567-e89b-12d3-a456-426655440002',
          name: 'Expired',
        },
        {
          description: 'The License has been issued.',
          id: '123e4567-e89b-12d3-a456-426655440003',
          name: 'Issued',
        },
        {
          description: 'The License is pending approval.',
          id: '123e4567-e89b-12d3-a456-426655440004',
          name: 'Pending Approval',
        },
        {
          description: 'The License has been suspended.',
          id: '123e4567-e89b-12d3-a456-426655440005',
          name: 'Suspended',
        },
      ],
    ],
  }),
})

export const getClassificationsLicenseTypesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(LicenseTypeSchema).meta({
    examples: [
      [
        {
          description:
            'To conduct a financial services business in Australia, you must have an Australian Financial Services (AFS) licence.',
          id: '123e4567-e89b-12d3-a456-426655440001',
          name: 'Australian Financial Services License',
        },
        {
          description: 'To conduct a <insert-name-here> business you must have a 2B licence.',
          id: '123e4567-e89b-12d3-a456-426655440002',
          name: '2B License',
        },
      ],
    ],
  }),
})

export const getClassificationsNameDirectionsHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(NameDirectionSchema).meta({
    examples: [
      [
        {
          description: 'The full name or formal salutation is rendered left to right.',
          id: '123e4567-e89b-12d3-a456-426655440001',
          name: 'left-to-right',
        },
        {
          description: 'The full name or formal salutation is rendered right to left.',
          id: '123e4567-e89b-12d3-a456-426655440002',
          name: 'right-to-left',
        },
      ],
    ],
  }),
})

export const getClassificationsNamePrefixesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(NamePrefixSchema).meta({
    examples: [
      [
        {
          description: 'A title used before a family name or formal salutation to address a man.',
          id: '123e4567-e89b-12d3-a456-426655440001',
          name: 'Mr',
        },
        {
          description: 'A title used before a family name or formal salutation to address a woman.',
          id: '123e4567-e89b-12d3-a456-426655440002',
          name: 'Ms',
        },
      ],
    ],
  }),
})

export const getClassificationsNameTypesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(NameTypeSchema).meta({
    examples: [
      [
        {
          description: 'An alternate name used by a party.',
          id: '123e4567-e89b-12d3-a456-426655440001',
          name: 'Alias',
        },
        {
          description: 'The primary name used by a party.',
          id: '123e4567-e89b-12d3-a456-426655440002',
          name: 'Principal Name',
        },
      ],
    ],
  }),
})

export const getClassificationsRegisteredIdentifierTypesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(RegisteredIdentifierTypeSchema).meta({
    examples: [
      [
        {
          description:
            'An Australian Business Number (ABN) is a unique eleven-character number issued by the Australian Business Register (ABR).',
          id: '123e4567-e89b-12d3-a456-426655440001',
          name: 'ABN',
        },
        {
          description:
            'An Australian Company Number (ACN) is a unique nine-character number issued by the Australian Securities and Investments Commission (ASIC).',
          id: '123e4567-e89b-12d3-a456-426655440002',
          name: 'ACN',
        },
      ],
    ],
  }),
})

export const getClassificationsRolesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(RoleSchema).meta({
    examples: [
      [
        {
          id: '123e4567-e89b-12d3-a456-426655440001',
          reciprocalRole: 'Company',
          reciprocalRoleDescription: 'An incorporated legal entity.',
          relationship: 'Directorship',
          role: 'Director',
          roleDescription:
            "An individual responsible for managing a company's business activities.",
        },
        {
          id: '123e4567-e89b-12d3-a456-426655440002',
          reciprocalRole: 'Employer',
          reciprocalRoleDescription: 'An individual or organisation that employs people.',
          relationship: 'Employment',
          role: 'Employee',
          roleDescription: 'An individual employed for wages or salary.',
        },
      ],
    ],
  }),
})

export const getIndividualsHandler = defineHandler({
  query: z.object({
    dateOfBirth: z.string().exactOptional(),
    placeOfBirth: z.string().exactOptional(),
  }),
  header: z.object({ apikey: z.string() }),
  response: z.array(IndividualSchema),
})

export const postIndividualsHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  json: IndividualSchema,
  response: IndividualSchema,
})

export const getIndividualsPartyIdHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: IndividualSchema,
})

export const putIndividualsPartyIdHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: IndividualSchema,
  response: IndividualSchema,
})

export const deleteIndividualsPartyIdHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getIndividualsPartyIdAddressesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: z.array(AddressSchema),
})

export const postIndividualsPartyIdAddressesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: AddressSchema,
  response: AddressSchema,
})

export const getIndividualsPartyIdAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: AddressSchema,
})

export const putIndividualsPartyIdAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: AddressSchema,
  response: AddressSchema,
})

export const deleteIndividualsPartyIdAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getIndividualsPartyIdBusinessNamesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: z.array(BusinessNameSchema),
})

export const postIndividualsPartyIdBusinessNamesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: BusinessNameSchema,
  response: BusinessNameSchema,
})

export const getIndividualsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: BusinessNameSchema,
})

export const putIndividualsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: BusinessNameSchema,
  response: BusinessNameSchema,
})

export const deleteIndividualsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getIndividualsPartyIdElectronicAddressesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: z.array(ElectronicAddressSchema),
})

export const postIndividualsPartyIdElectronicAddressesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: ElectronicAddressSchema,
  response: ElectronicAddressSchema,
})

export const getIndividualsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: ElectronicAddressSchema,
})

export const putIndividualsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: ElectronicAddressSchema,
  response: ElectronicAddressSchema,
})

export const deleteIndividualsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getIndividualsPartyIdLicensesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: z.array(LicenseSchema),
})

export const postIndividualsPartyIdLicensesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: LicenseSchema,
  response: LicenseSchema,
})

export const getIndividualsPartyIdLicensesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: LicenseSchema,
})

export const putIndividualsPartyIdLicensesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: LicenseSchema,
  response: LicenseSchema,
})

export const deleteIndividualsPartyIdLicensesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getIndividualsPartyIdRolesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: z.array(PartyRoleSchema),
})

export const postIndividualsPartyIdRolesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: PartyRoleSchema,
  response: PartyRoleSchema,
})

export const getIndividualsPartyIdRolesRoleIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), roleId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: PartyRoleSchema,
})

export const putIndividualsPartyIdRolesRoleIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), roleId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: PartyRoleSchema,
  response: PartyRoleSchema,
})

export const deleteIndividualsPartyIdRolesRoleIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), roleId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getLicensesHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  response: z.array(LicenseSchema),
})

export const getOrganisationsHandler = defineHandler({
  query: z.object({
    registeredIdentifier: z.string().exactOptional(),
    identifier: z.string().exactOptional(),
  }),
  header: z.object({ apikey: z.string() }),
  response: z.array(OrganisationSchema),
})

export const postOrganisationsHandler = defineHandler({
  header: z.object({ apikey: z.string() }),
  json: OrganisationSchema,
  response: OrganisationSchema,
})

export const getOrganisationsPartyIdHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: OrganisationSchema,
})

export const putOrganisationsPartyIdHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: OrganisationSchema,
  response: OrganisationSchema,
})

export const deleteOrganisationsPartyIdHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getOrganisationsPartyIdAddressesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: z.array(AddressSchema),
})

export const postOrganisationsPartyIdAddressesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: AddressSchema,
  response: AddressSchema,
})

export const getOrganisationsPartyIdAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: AddressSchema,
})

export const putOrganisationsPartyIdAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: AddressSchema,
  response: AddressSchema,
})

export const deleteOrganisationsPartyIdAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getOrganisationsPartyIdBusinessNamesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: z.array(BusinessNameSchema),
})

export const postOrganisationsPartyIdBusinessNamesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: BusinessNameSchema,
  response: BusinessNameSchema,
})

export const getOrganisationsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: BusinessNameSchema,
})

export const putOrganisationsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: BusinessNameSchema,
  response: BusinessNameSchema,
})

export const deleteOrganisationsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getOrganisationsPartyIdElectronicAddressesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: z.array(ElectronicAddressSchema),
})

export const postOrganisationsPartyIdElectronicAddressesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: ElectronicAddressSchema,
  response: ElectronicAddressSchema,
})

export const getOrganisationsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: ElectronicAddressSchema,
})

export const putOrganisationsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: ElectronicAddressSchema,
  response: ElectronicAddressSchema,
})

export const deleteOrganisationsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), addressId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getOrganisationsPartyIdLicensesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: z.array(LicenseSchema),
})

export const postOrganisationsPartyIdLicensesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: LicenseSchema,
  response: LicenseSchema,
})

export const getOrganisationsPartyIdLicensesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: LicenseSchema,
})

export const putOrganisationsPartyIdLicensesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: LicenseSchema,
  response: LicenseSchema,
})

export const deleteOrganisationsPartyIdLicensesProductIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), productId: z.string() }),
  header: z.object({ apikey: z.string() }),
})

export const getOrganisationsPartyIdRolesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: z.array(PartyRoleSchema),
})

export const postOrganisationsPartyIdRolesHandler = defineHandler({
  param: z.object({ partyId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: PartyRoleSchema,
  response: PartyRoleSchema,
})

export const getOrganisationsPartyIdRolesRoleIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), roleId: z.string() }),
  header: z.object({ apikey: z.string() }),
  response: PartyRoleSchema,
})

export const putOrganisationsPartyIdRolesRoleIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), roleId: z.string() }),
  header: z.object({ apikey: z.string() }),
  json: PartyRoleSchema,
  response: PartyRoleSchema,
})

export const deleteOrganisationsPartyIdRolesRoleIdHandler = defineHandler({
  param: z.object({ partyId: z.string(), roleId: z.string() }),
  header: z.object({ apikey: z.string() }),
})
