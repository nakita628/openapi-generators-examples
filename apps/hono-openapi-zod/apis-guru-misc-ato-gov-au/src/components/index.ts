import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ResourceIdSchema = z
  .string()
  .max(36)
  .meta({
    description: 'The resource ID. Defaults to UUID v4',
    examples: ['123e4567-e89b-12d3-a456-426655440000'],
  })
  .meta({ ref: 'resourceId' })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const AddressIdSchema = z
  .intersection(ResourceIdSchema, z.string())
  .meta({ ref: 'addressId' })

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
  .meta({ ref: 'address' })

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
  .meta({ ref: 'type' })

export type Type = z.infer<typeof TypeSchema>

export const AddressTypeSchema = z
  .intersection(TypeSchema, z.object({}))
  .meta({ ref: 'address-type' })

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
  .meta({ ref: 'business-name' })

export type BusinessName = z.infer<typeof BusinessNameSchema>

export const BusinessNameLifecycleStateSchema = z
  .intersection(TypeSchema, z.object({}))
  .meta({ ref: 'business-name-lifecycle-state' })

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
  .meta({ ref: 'electronic-address' })

export type ElectronicAddress = z.infer<typeof ElectronicAddressSchema>

export const ElectronicAddressTypeSchema = z
  .intersection(TypeSchema, z.object({}))
  .meta({ ref: 'electronic-address-type' })

export type ElectronicAddressType = z.infer<typeof ElectronicAddressTypeSchema>

export const ErrorDetailsSchema = z
  .object({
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
  .meta({ ref: 'error-details' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const FailedPreconditionSchema = z
  .object({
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
  .meta({ ref: 'failed-precondition' })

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
  .meta({ ref: 'gender' })

export type Gender = z.infer<typeof GenderSchema>

export const IndividualAddressSchema = z
  .intersection(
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
  .meta({ ref: 'individual-address' })

export type IndividualAddress = z.infer<typeof IndividualAddressSchema>

export const PartyIdSchema = z.intersection(ResourceIdSchema, z.string()).meta({ ref: 'partyId' })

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
  .meta({ ref: 'individual-name' })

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
  .meta({ ref: 'individual' })

export type Individual = z.infer<typeof IndividualSchema>

export const InvalidArgumentSchema = z
  .object({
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
  .meta({ ref: 'invalid-argument' })

export type InvalidArgument = z.infer<typeof InvalidArgumentSchema>

export const LegalEntityTypeSchema = z
  .intersection(TypeSchema, z.object({}))
  .meta({ ref: 'legal-entity-type' })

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
  .meta({ ref: 'license' })

export type License = z.infer<typeof LicenseSchema>

export const LicenseLifecycleStateSchema = z
  .intersection(TypeSchema, z.object({}))
  .meta({ ref: 'license-lifecycle-state' })

export type LicenseLifecycleState = z.infer<typeof LicenseLifecycleStateSchema>

export const LicenseTypeSchema = z
  .intersection(TypeSchema, z.object({}))
  .meta({ ref: 'license-type' })

export type LicenseType = z.infer<typeof LicenseTypeSchema>

export const NameDirectionSchema = z
  .intersection(TypeSchema, z.object({}))
  .meta({ ref: 'name-direction' })

export type NameDirection = z.infer<typeof NameDirectionSchema>

export const NamePrefixSchema = z
  .intersection(TypeSchema, z.object({}))
  .meta({ ref: 'name-prefix' })

export type NamePrefix = z.infer<typeof NamePrefixSchema>

export const NameTypeSchema = z.intersection(TypeSchema, z.object({})).meta({ ref: 'name-type' })

export type NameType = z.infer<typeof NameTypeSchema>

export const NotFoundSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The error code.', examples: ['404'] })
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    message: z
      .string()
      .meta({
        description: 'The error message.',
        examples: ['The specified resource was not found'],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The error status.', examples: ['NOT_FOUND'] })
      .exactOptional(),
  })
  .meta({ ref: 'not-found' })

export type NotFound = z.infer<typeof NotFoundSchema>

export const OrganisationAddressSchema = z
  .intersection(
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
  .meta({ ref: 'organisation-address' })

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
  .meta({ ref: 'organisation-name' })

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
  .meta({ ref: 'registered-identifier' })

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
  .meta({ ref: 'organisation' })

export type Organisation = z.infer<typeof OrganisationSchema>

export const RoleIdSchema = z.intersection(ResourceIdSchema, z.string()).meta({ ref: 'roleId' })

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
  .meta({ ref: 'party-role' })

export type PartyRole = z.infer<typeof PartyRoleSchema>

export const PermissionDeniedSchema = z
  .object({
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
  .meta({ ref: 'permission-denied' })

export type PermissionDenied = z.infer<typeof PermissionDeniedSchema>

export const RegisteredIdentifierTypeSchema = z
  .intersection(TypeSchema, z.object({}))
  .meta({ ref: 'registered-identifier-type' })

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
  .meta({ ref: 'role' })

export type Role = z.infer<typeof RoleSchema>

export const UnauthenticatedSchema = z
  .object({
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
  .meta({ ref: 'unauthenticated' })

export type Unauthenticated = z.infer<typeof UnauthenticatedSchema>

export const AddressIdParamsSchema = resolver(z.string())
export const ApiKeyParamsSchema = resolver(z.string())
export const DateOfBirthParamsSchema = resolver(z.string())
export const IdentifierParamsSchema = resolver(z.string())
export const PartyIdParamsSchema = resolver(z.string())
export const PlaceOfBirthParamsSchema = resolver(z.string())
export const ProductIdParamsSchema = resolver(z.string())
export const RegisteredIdentifierParamsSchema = resolver(z.string())
export const RoleIdParamsSchema = resolver(z.string())

export const LicenseRequestBody = {
  content: { 'application/json': { schema: resolver(LicenseSchema) } },
  description: 'License resource',
  required: true,
}
export const IndividualRequestBody = {
  content: { 'application/json': { schema: resolver(IndividualSchema) } },
  description: 'Individual resource',
  required: true,
}
export const AddressRequestBody = {
  content: { 'application/json': { schema: resolver(AddressSchema) } },
  description: 'Address resource',
  required: true,
}
export const BusinessNameRequestBody = {
  content: { 'application/json': { schema: resolver(BusinessNameSchema) } },
  description: 'Business Name resource',
  required: true,
}
export const ElectronicAddressRequestBody = {
  content: { 'application/json': { schema: resolver(ElectronicAddressSchema) } },
  description: 'Electronic Address resource',
  required: true,
}
export const PartyRoleRequestBody = {
  content: { 'application/json': { schema: resolver(PartyRoleSchema) } },
  description: 'Role resource',
  required: true,
}
export const OrganisationRequestBody = {
  content: { 'application/json': { schema: resolver(OrganisationSchema) } },
  description: 'Organisation resource',
  required: true,
}

export const FailedPreconditionResponse = {
  description: 'Request can not be executed in the current system state',
  content: { 'application/json': { schema: resolver(FailedPreconditionSchema) } },
}
export const InvalidArgumentResponse = {
  description: 'The client specified an invalid argument',
  content: { 'application/json': { schema: resolver(InvalidArgumentSchema) } },
}
export const NotFoundResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: resolver(NotFoundSchema) } },
}
export const PermissionDeniedResponse = {
  description: 'The client does not have sufficient permission',
  content: { 'application/json': { schema: resolver(PermissionDeniedSchema) } },
}
export const UnauthenticatedResponse = {
  description: 'Request not authenticated due to missing, invalid, or expired token',
  content: { 'application/json': { schema: resolver(UnauthenticatedSchema) } },
}
