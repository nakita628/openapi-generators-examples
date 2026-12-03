import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ResourceIdSchema = Type.String({
  ref: 'resourceId',
  maxLength: 36,
  description: 'The resource ID. Defaults to UUID v4',
  examples: ['123e4567-e89b-12d3-a456-426655440000'],
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const AddressIdSchema = Type.Intersect([ResourceIdSchema, Type.String()], {
  ref: 'addressId',
})

export type AddressId = Static<typeof AddressIdSchema>

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'The city.', examples: ['Canberra'] })),
    country: Type.Optional(Type.String({ description: 'The country.', examples: ['Australia'] })),
    fromDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(AddressIdSchema),
    line1: Type.Optional(
      Type.String({ description: 'The address line 1.', examples: ['Level 7'] }),
    ),
    line2: Type.Optional(
      Type.String({ description: 'The address line 2.', examples: ['21 Genge Street'] }),
    ),
    line3: Type.Optional(Type.String({ description: 'The address line 3.', examples: [''] })),
    name: Type.Optional(
      Type.String({ description: 'The address name.', examples: ['Kembery Building'] }),
    ),
    postalCode: Type.Optional(Type.String({ description: 'The postal code.', examples: ['2601'] })),
    suburb: Type.Optional(Type.String({ description: 'The suburb.', examples: ['Civic'] })),
    toDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      }),
    ),
  },
  { ref: 'address', description: 'The Address resource.' },
)

export type Address = Static<typeof AddressSchema>

export const TypeSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The scheme value description.' })),
    id: Type.Optional(ResourceIdSchema),
    name: Type.Optional(Type.String({ description: 'The scheme value.' })),
  },
  { ref: 'type', description: 'The Type resource.' },
)

export type TypeType = Static<typeof TypeSchema>

export const AddressTypeSchema = Type.Intersect([TypeSchema, Type.Object({})], {
  ref: 'address-type',
})

export type AddressType = Static<typeof AddressTypeSchema>

export const BusinessNameSchema = Type.Object(
  {
    fromDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    lifecycleState: Type.Optional(
      Type.Union(
        [
          Type.Literal('Approved'),
          Type.Literal('Expired'),
          Type.Literal('Issued'),
          Type.Literal('Pending Approval'),
          Type.Literal('Suspended'),
        ],
        { description: "The business name's lifecycle state.", default: 'Pending Approval' },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'The business name.', examples: ['XYZ Technology Ventures'] }),
    ),
    toDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      }),
    ),
  },
  { ref: 'business-name', description: 'The Business Name resource.' },
)

export type BusinessName = Static<typeof BusinessNameSchema>

export const BusinessNameLifecycleStateSchema = Type.Intersect([TypeSchema, Type.Object({})], {
  ref: 'business-name-lifecycle-state',
})

export type BusinessNameLifecycleState = Static<typeof BusinessNameLifecycleStateSchema>

export const ElectronicAddressSchema = Type.Object(
  {
    areaCode: Type.Optional(
      Type.String({ description: 'The area code, for example, "02".', examples: ['02'] }),
    ),
    countryPrefix: Type.Optional(
      Type.String({ description: 'The country prefix, for example, "61".', examples: ['61'] }),
    ),
    electronicAddressType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Email'),
          Type.Literal('Fax'),
          Type.Literal('Landline'),
          Type.Literal('Mobile'),
          Type.Literal('Website'),
        ],
        { description: 'The electronic address type.', default: 'Landline' },
      ),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email address, for example, "robert.ferguson@ato.gov.au".',
        examples: [''],
      }),
    ),
    extension: Type.Optional(
      Type.String({ description: 'The extension number, for example, "4453".', examples: [''] }),
    ),
    fromDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(AddressIdSchema),
    number: Type.Optional(
      Type.String({ description: 'The number, for example, "62164453".', examples: ['62164453'] }),
    ),
    toDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The website address, for example, "https://ato.gov.au".',
        examples: [''],
      }),
    ),
  },
  { ref: 'electronic-address', description: 'The Electronic Address resource.' },
)

export type ElectronicAddress = Static<typeof ElectronicAddressSchema>

export const ElectronicAddressTypeSchema = Type.Intersect([TypeSchema, Type.Object({})], {
  ref: 'electronic-address-type',
})

export type ElectronicAddressType = Static<typeof ElectronicAddressTypeSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'The error code.', examples: ['NullValue'] })),
    message: Type.Optional(
      Type.String({
        description: 'The error message.',
        examples: ['Family name must not be null'],
      }),
    ),
    target: Type.Optional(
      Type.String({ description: 'The error target.', examples: ['familyName'] }),
    ),
  },
  { ref: 'error-details' },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const FailedPreconditionSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'The error code.', examples: ['400'] })),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    message: Type.Optional(
      Type.String({
        description: 'The error message.',
        examples: ['Request can not be executed in the current system state'],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The error status.', examples: ['FAILED_PRECONDITION'] }),
    ),
  },
  { ref: 'failed-precondition' },
)

export type FailedPrecondition = Static<typeof FailedPreconditionSchema>

export const GenderSchema = Type.Object(
  {
    gender: Type.Optional(Type.String({ description: 'The gender.' })),
    id: Type.Optional(ResourceIdSchema),
  },
  { ref: 'gender', description: 'The Gender resource.' },
)

export type Gender = Static<typeof GenderSchema>

export const IndividualAddressSchema = Type.Intersect(
  [
    AddressSchema,
    Type.Object({
      addressType: Type.Optional(
        Type.Union(
          [
            Type.Literal('Mailing'),
            Type.Literal('Principal Place of Business'),
            Type.Literal('Principal Place of Residence'),
          ],
          { description: 'The address type.', default: 'Principal Place of Residence' },
        ),
      ),
      fromDate: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
          examples: ['1979-01-13T09:05:06+10:00'],
          readOnly: true,
        }),
      ),
      toDate: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
          examples: [''],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'individual-address' },
)

export type IndividualAddress = Static<typeof IndividualAddressSchema>

export const PartyIdSchema = Type.Intersect([ResourceIdSchema, Type.String()], { ref: 'partyId' })

export type PartyId = Static<typeof PartyIdSchema>

export const IndividualNameSchema = Type.Object(
  {
    direction: Type.Optional(
      Type.Union([Type.Literal('left-to-right'), Type.Literal('right-to-left')], {
        description: "The direction used to render the individual's name.",
        default: 'left-to-right',
      }),
    ),
    familyName: Type.Optional(
      Type.String({ description: "The individual's family name.", examples: ['Ferguson'] }),
    ),
    formalSalutation: Type.Optional(
      Type.String({
        description: 'The individual\'s formal salutation, for example, "Mr William Smith".',
        examples: ['Mr Robert Ferguson'],
      }),
    ),
    fromDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    givenName: Type.Optional(
      Type.String({ description: "The individual's given name.", examples: ['Robert'] }),
    ),
    id: Type.Optional(ResourceIdSchema),
    informalSalutation: Type.Optional(
      Type.String({
        description: 'The individual\'s informal salutation, for example, "Bill".',
        examples: ['Rob'],
      }),
    ),
    middleName: Type.Optional(
      Type.String({ description: "The individual's middle name.", examples: ['James'] }),
    ),
    namePrefix: Type.Optional(
      Type.Union([Type.Literal('Mr'), Type.Literal('Ms')], {
        description: "The individual's name prefix.",
        default: 'Mr',
      }),
    ),
    nameSuffix: Type.Optional(
      Type.String({
        description: 'The individual\'s name suffix, for example, "Jr" or "Sr".',
        examples: [''],
      }),
    ),
    nameType: Type.Optional(
      Type.Union([Type.Literal('Alias'), Type.Literal('Principal Name')], {
        description: 'The name type.',
        default: 'Principal Name',
      }),
    ),
    toDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      }),
    ),
  },
  { ref: 'individual-name', description: 'The Individual Name resource.' },
)

export type IndividualName = Static<typeof IndividualNameSchema>

export const IndividualSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(IndividualAddressSchema)),
    dateOfBirth: Type.String({
      format: 'date',
      description:
        "The individual's date of birth, for example, `1979-01-13` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
      examples: ['1979-01-13'],
    }),
    electronicAddresses: Type.Optional(Type.Array(ElectronicAddressSchema)),
    fromDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    gender: Type.Optional(
      Type.Union(
        [
          Type.Literal('Female'),
          Type.Literal('Male'),
          Type.Literal('Not Applicable'),
          Type.Literal('Not Known'),
        ],
        { description: "The individual's gender.", default: 'Male' },
      ),
    ),
    id: Type.Optional(PartyIdSchema),
    names: Type.Optional(Type.Array(IndividualNameSchema)),
    placeOfBirth: Type.String({
      description: "The individual's place of birth, for example, `Tamworth`.",
      examples: ['Tamworth'],
    }),
    toDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      }),
    ),
  },
  { ref: 'individual', description: 'The Individual resource.' },
)

export type Individual = Static<typeof IndividualSchema>

export const InvalidArgumentSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'The error code.', examples: ['400'] })),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    message: Type.Optional(
      Type.String({
        description: 'The error message.',
        examples: ['The client specified an invalid argument'],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The error status.', examples: ['INVALID_ARGUMENT'] }),
    ),
  },
  { ref: 'invalid-argument' },
)

export type InvalidArgument = Static<typeof InvalidArgumentSchema>

export const LegalEntityTypeSchema = Type.Intersect([TypeSchema, Type.Object({})], {
  ref: 'legal-entity-type',
})

export type LegalEntityType = Static<typeof LegalEntityTypeSchema>

export const LicenseSchema = Type.Object(
  {
    fromDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    licenseType: Type.Optional(
      Type.Union(
        [Type.Literal('Australian Financial Services License'), Type.Literal('License 2B')],
        { description: 'The license type.', default: 'Australian Financial Services License' },
      ),
    ),
    lifecycleState: Type.Optional(
      Type.Union(
        [
          Type.Literal('Approved'),
          Type.Literal('Expired'),
          Type.Literal('Issued'),
          Type.Literal('Pending Approval'),
          Type.Literal('Suspended'),
        ],
        { description: "The business name's lifecycle state.", default: 'Pending Approval' },
      ),
    ),
    toDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      }),
    ),
  },
  { ref: 'license', description: 'The License resource.' },
)

export type License = Static<typeof LicenseSchema>

export const LicenseLifecycleStateSchema = Type.Intersect([TypeSchema, Type.Object({})], {
  ref: 'license-lifecycle-state',
})

export type LicenseLifecycleState = Static<typeof LicenseLifecycleStateSchema>

export const LicenseTypeSchema = Type.Intersect([TypeSchema, Type.Object({})], {
  ref: 'license-type',
})

export type LicenseType = Static<typeof LicenseTypeSchema>

export const NameDirectionSchema = Type.Intersect([TypeSchema, Type.Object({})], {
  ref: 'name-direction',
})

export type NameDirection = Static<typeof NameDirectionSchema>

export const NamePrefixSchema = Type.Intersect([TypeSchema, Type.Object({})], {
  ref: 'name-prefix',
})

export type NamePrefix = Static<typeof NamePrefixSchema>

export const NameTypeSchema = Type.Intersect([TypeSchema, Type.Object({})], { ref: 'name-type' })

export type NameType = Static<typeof NameTypeSchema>

export const NotFoundSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'The error code.', examples: ['404'] })),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    message: Type.Optional(
      Type.String({
        description: 'The error message.',
        examples: ['The specified resource was not found'],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The error status.', examples: ['NOT_FOUND'] }),
    ),
  },
  { ref: 'not-found' },
)

export type NotFound = Static<typeof NotFoundSchema>

export const OrganisationAddressSchema = Type.Intersect(
  [
    AddressSchema,
    Type.Object({
      addressType: Type.Optional(
        Type.Union([Type.Literal('Mailing'), Type.Literal('Principal Place of Business')], {
          description: 'The address type.',
          default: 'Principal Place of Business',
        }),
      ),
      fromDate: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
          examples: ['1979-01-13T09:05:06+10:00'],
          readOnly: true,
        }),
      ),
      toDate: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
          examples: [''],
          readOnly: true,
        }),
      ),
    }),
  ],
  { ref: 'organisation-address' },
)

export type OrganisationAddress = Static<typeof OrganisationAddressSchema>

export const OrganisationNameSchema = Type.Object(
  {
    fromDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1928-03-03T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    name: Type.Optional(
      Type.String({
        description: "The organisation's name.",
        examples: ['321 Technology Ventures'],
      }),
    ),
    toDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      }),
    ),
  },
  { ref: 'organisation-name', description: 'The Organisation Name resource.' },
)

export type OrganisationName = Static<typeof OrganisationNameSchema>

export const RegisteredIdentifierSchema = Type.Object(
  {
    fromDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(ResourceIdSchema),
    identifier: Type.Optional(
      Type.String({ description: 'The registered identifier.', examples: ['123456789'] }),
    ),
    identifierType: Type.Optional(
      Type.Union([Type.Literal('ACN'), Type.Literal('ABN')], {
        description: 'The registered identifier type.',
        default: 'ACN',
      }),
    ),
    toDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      }),
    ),
  },
  { ref: 'registered-identifier', description: 'The Registered Identifier resource.' },
)

export type RegisteredIdentifier = Static<typeof RegisteredIdentifierSchema>

export const OrganisationSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(OrganisationAddressSchema)),
    electronicAddresses: Type.Optional(Type.Array(ElectronicAddressSchema)),
    establishmentDate: Type.String({
      format: 'date',
      description:
        "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
      examples: ['1928-03-03'],
    }),
    fromDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['1979-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(PartyIdSchema),
    legalEntityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Company'),
          Type.Literal('Partnership'),
          Type.Literal('Trust'),
          Type.Literal('Joint Venture'),
        ],
        { description: "The organisation's legal entity type.", default: 'Company' },
      ),
    ),
    names: Type.Optional(Type.Array(OrganisationNameSchema)),
    registeredIdentifiers: Type.Optional(Type.Array(RegisteredIdentifierSchema)),
    toDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      }),
    ),
  },
  { ref: 'organisation', description: 'The Organisation resource.' },
)

export type Organisation = Static<typeof OrganisationSchema>

export const RoleIdSchema = Type.Intersect([ResourceIdSchema, Type.String()], { ref: 'roleId' })

export type RoleId = Static<typeof RoleIdSchema>

export const PartyRoleSchema = Type.Object(
  {
    fromDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: ['2016-01-13T09:05:06+10:00'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(RoleIdSchema),
    partyRoleType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Director'),
          Type.Literal('Employee'),
          Type.Literal('Member'),
          Type.Literal('Partner'),
          Type.Literal('Trustee'),
        ],
        { description: "The party's role type.", default: 'Employee' },
      ),
    ),
    relatedPartyId: PartyIdSchema,
    relatedPartyRoleType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Association'),
          Type.Literal('Company'),
          Type.Literal('Employer'),
          Type.Literal('Organisation'),
          Type.Literal('Partnership'),
          Type.Literal('Trust'),
        ],
        { description: "The related party's role type.", default: 'Employer' },
      ),
    ),
    relationshipType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Directorship'),
          Type.Literal('Employment'),
          Type.Literal('Membership'),
          Type.Literal('Partnership'),
          Type.Literal('Trusteeship'),
        ],
        { description: 'The relationship type.', default: 'Employment' },
      ),
    ),
    toDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        examples: [''],
        readOnly: true,
      }),
    ),
  },
  { ref: 'party-role', description: 'The Party Role resource.' },
)

export type PartyRole = Static<typeof PartyRoleSchema>

export const PermissionDeniedSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'The error code.', examples: ['403'] })),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    message: Type.Optional(
      Type.String({
        description: 'The error message.',
        examples: ['The client does not have sufficient permission'],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The error status.', examples: ['PERMISSION_DENIED'] }),
    ),
  },
  { ref: 'permission-denied' },
)

export type PermissionDenied = Static<typeof PermissionDeniedSchema>

export const RegisteredIdentifierTypeSchema = Type.Intersect([TypeSchema, Type.Object({})], {
  ref: 'registered-identifier-type',
})

export type RegisteredIdentifierType = Static<typeof RegisteredIdentifierTypeSchema>

export const RoleSchema = Type.Object(
  {
    id: Type.Optional(ResourceIdSchema),
    reciprocalRole: Type.Optional(Type.String({ description: 'The reciprocal role name.' })),
    reciprocalRoleDescription: Type.Optional(
      Type.String({ description: 'The reciprocal role description.' }),
    ),
    relationship: Type.Optional(Type.String({ description: 'The relationship name.' })),
    role: Type.Optional(Type.String({ description: 'The role name.' })),
    roleDescription: Type.Optional(Type.String({ description: 'The role description.' })),
  },
  { ref: 'role', description: 'The Role Type resource.' },
)

export type Role = Static<typeof RoleSchema>

export const UnauthenticatedSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'The error code.', examples: ['401'] })),
    details: Type.Optional(ErrorDetailsSchema),
    message: Type.Optional(
      Type.String({
        description: 'The error message.',
        examples: ['Request not authenticated due to missing, invalid, or expired token'],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The error status.', examples: ['UNAUTHENTICATED'] }),
    ),
  },
  { ref: 'unauthenticated' },
)

export type Unauthenticated = Static<typeof UnauthenticatedSchema>

export const AddressIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ApiKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DateOfBirthParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdentifierParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PartyIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PlaceOfBirthParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProductIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RegisteredIdentifierParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RoleIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const LicenseRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LicenseSchema)) } },
  description: 'License resource',
  required: true,
}
export const IndividualRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(IndividualSchema)) } },
  description: 'Individual resource',
  required: true,
}
export const AddressRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddressSchema)) } },
  description: 'Address resource',
  required: true,
}
export const BusinessNameRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BusinessNameSchema)) } },
  description: 'Business Name resource',
  required: true,
}
export const ElectronicAddressRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ElectronicAddressSchema)) },
  },
  description: 'Electronic Address resource',
  required: true,
}
export const PartyRoleRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PartyRoleSchema)) } },
  description: 'Role resource',
  required: true,
}
export const OrganisationRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(OrganisationSchema)) } },
  description: 'Organisation resource',
  required: true,
}

export const FailedPreconditionResponse = {
  description: 'Request can not be executed in the current system state',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(FailedPreconditionSchema)) },
  },
}
export const InvalidArgumentResponse = {
  description: 'The client specified an invalid argument',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvalidArgumentSchema)) } },
}
export const NotFoundResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
}
export const PermissionDeniedResponse = {
  description: 'The client does not have sufficient permission',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PermissionDeniedSchema)) } },
}
export const UnauthenticatedResponse = {
  description: 'Request not authenticated due to missing, invalid, or expired token',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(UnauthenticatedSchema)) } },
}
