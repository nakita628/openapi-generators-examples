import { t } from 'elysia'

export const ResourceIdSchema = t.String({
  maxLength: 36,
  example: '123e4567-e89b-12d3-a456-426655440000',
  description: 'The resource ID. Defaults to UUID v4',
})

export const AddressIdSchema = t.Intersect([ResourceIdSchema, t.String()])

export const AddressSchema = t.Object(
  {
    city: t.Optional(t.String({ example: 'Canberra', description: 'The city.' })),
    country: t.Optional(t.String({ example: 'Australia', description: 'The country.' })),
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1979-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(AddressIdSchema),
    line1: t.Optional(t.String({ example: 'Level 7', description: 'The address line 1.' })),
    line2: t.Optional(t.String({ example: '21 Genge Street', description: 'The address line 2.' })),
    line3: t.Optional(t.String({ example: '', description: 'The address line 3.' })),
    name: t.Optional(t.String({ example: 'Kembery Building', description: 'The address name.' })),
    postalCode: t.Optional(t.String({ example: '2601', description: 'The postal code.' })),
    suburb: t.Optional(t.String({ example: 'Civic', description: 'The suburb.' })),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  },
  { description: 'The Address resource.' },
)

export const TypeSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The scheme value description.' })),
    id: t.ReadonlyOptional(ResourceIdSchema),
    name: t.Optional(t.String({ description: 'The scheme value.' })),
  },
  { description: 'The Type resource.' },
)

export const AddressTypeSchema = t.Intersect([TypeSchema, t.Object({})])

export const BusinessNameSchema = t.Object(
  {
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1979-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(ResourceIdSchema),
    lifecycleState: t.Optional(
      t.UnionEnum(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended'], {
        description: "The business name's lifecycle state.",
        default: 'Pending Approval',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'XYZ Technology Ventures', description: 'The business name.' }),
    ),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  },
  { description: 'The Business Name resource.' },
)

export const BusinessNameLifecycleStateSchema = t.Intersect([TypeSchema, t.Object({})])

export const ElectronicAddressSchema = t.Object(
  {
    areaCode: t.Optional(
      t.String({ example: '02', description: 'The area code, for example, "02".' }),
    ),
    countryPrefix: t.Optional(
      t.String({ example: '61', description: 'The country prefix, for example, "61".' }),
    ),
    electronicAddressType: t.Optional(
      t.UnionEnum(['Email', 'Fax', 'Landline', 'Mobile', 'Website'], {
        description: 'The electronic address type.',
        default: 'Landline',
      }),
    ),
    email: t.Optional(
      t.String({
        example: '',
        description: 'The email address, for example, "robert.ferguson@ato.gov.au".',
      }),
    ),
    extension: t.Optional(
      t.String({ example: '', description: 'The extension number, for example, "4453".' }),
    ),
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1979-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(AddressIdSchema),
    number: t.Optional(
      t.String({ example: '62164453', description: 'The number, for example, "62164453".' }),
    ),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    url: t.Optional(
      t.String({
        example: '',
        description: 'The website address, for example, "https://ato.gov.au".',
      }),
    ),
  },
  { description: 'The Electronic Address resource.' },
)

export const ElectronicAddressTypeSchema = t.Intersect([TypeSchema, t.Object({})])

export const ErrorDetailsSchema = t.Object({
  code: t.Optional(t.String({ example: 'NullValue', description: 'The error code.' })),
  message: t.Optional(
    t.String({ example: 'Family name must not be null', description: 'The error message.' }),
  ),
  target: t.Optional(t.String({ example: 'familyName', description: 'The error target.' })),
})

export const FailedPreconditionSchema = t.Object({
  code: t.Optional(t.String({ example: '400', description: 'The error code.' })),
  details: t.Optional(t.Array(ErrorDetailsSchema)),
  message: t.Optional(
    t.String({
      example: 'Request can not be executed in the current system state',
      description: 'The error message.',
    }),
  ),
  status: t.Optional(
    t.String({ example: 'FAILED_PRECONDITION', description: 'The error status.' }),
  ),
})

export const GenderSchema = t.Object(
  {
    gender: t.Optional(t.String({ description: 'The gender.' })),
    id: t.ReadonlyOptional(ResourceIdSchema),
  },
  { description: 'The Gender resource.' },
)

export const IndividualAddressSchema = t.Intersect([
  AddressSchema,
  t.Object({
    addressType: t.Optional(
      t.UnionEnum(['Mailing', 'Principal Place of Business', 'Principal Place of Residence'], {
        description: 'The address type.',
        default: 'Principal Place of Residence',
      }),
    ),
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1979-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  }),
])

export const PartyIdSchema = t.Intersect([ResourceIdSchema, t.String()])

export const IndividualNameSchema = t.Object(
  {
    direction: t.Optional(
      t.UnionEnum(['left-to-right', 'right-to-left'], {
        description: "The direction used to render the individual's name.",
        default: 'left-to-right',
      }),
    ),
    familyName: t.Optional(
      t.String({ example: 'Ferguson', description: "The individual's family name." }),
    ),
    formalSalutation: t.Optional(
      t.String({
        example: 'Mr Robert Ferguson',
        description: 'The individual\'s formal salutation, for example, "Mr William Smith".',
      }),
    ),
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1979-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    givenName: t.Optional(
      t.String({ example: 'Robert', description: "The individual's given name." }),
    ),
    id: t.ReadonlyOptional(ResourceIdSchema),
    informalSalutation: t.Optional(
      t.String({
        example: 'Rob',
        description: 'The individual\'s informal salutation, for example, "Bill".',
      }),
    ),
    middleName: t.Optional(
      t.String({ example: 'James', description: "The individual's middle name." }),
    ),
    namePrefix: t.Optional(
      t.UnionEnum(['Mr', 'Ms'], { description: "The individual's name prefix.", default: 'Mr' }),
    ),
    nameSuffix: t.Optional(
      t.String({
        example: '',
        description: 'The individual\'s name suffix, for example, "Jr" or "Sr".',
      }),
    ),
    nameType: t.Optional(
      t.UnionEnum(['Alias', 'Principal Name'], {
        description: 'The name type.',
        default: 'Principal Name',
      }),
    ),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  },
  { description: 'The Individual Name resource.' },
)

export const IndividualSchema = t.Object(
  {
    addresses: t.Optional(t.Array(IndividualAddressSchema)),
    dateOfBirth: t.Date({
      example: '1979-01-13',
      description:
        "The individual's date of birth, for example, `1979-01-13` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
    }),
    electronicAddresses: t.Optional(t.Array(ElectronicAddressSchema)),
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1979-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    gender: t.Optional(
      t.UnionEnum(['Female', 'Male', 'Not Applicable', 'Not Known'], {
        description: "The individual's gender.",
        default: 'Male',
      }),
    ),
    id: t.ReadonlyOptional(PartyIdSchema),
    names: t.Optional(t.Array(IndividualNameSchema)),
    placeOfBirth: t.String({
      example: 'Tamworth',
      description: "The individual's place of birth, for example, `Tamworth`.",
    }),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  },
  { description: 'The Individual resource.' },
)

export const InvalidArgumentSchema = t.Object({
  code: t.Optional(t.String({ example: '400', description: 'The error code.' })),
  details: t.Optional(t.Array(ErrorDetailsSchema)),
  message: t.Optional(
    t.String({
      example: 'The client specified an invalid argument',
      description: 'The error message.',
    }),
  ),
  status: t.Optional(t.String({ example: 'INVALID_ARGUMENT', description: 'The error status.' })),
})

export const LegalEntityTypeSchema = t.Intersect([TypeSchema, t.Object({})])

export const LicenseSchema = t.Object(
  {
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1979-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(ResourceIdSchema),
    licenseType: t.Optional(
      t.UnionEnum(['Australian Financial Services License', 'License 2B'], {
        description: 'The license type.',
        default: 'Australian Financial Services License',
      }),
    ),
    lifecycleState: t.Optional(
      t.UnionEnum(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended'], {
        description: "The business name's lifecycle state.",
        default: 'Pending Approval',
      }),
    ),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  },
  { description: 'The License resource.' },
)

export const LicenseLifecycleStateSchema = t.Intersect([TypeSchema, t.Object({})])

export const LicenseTypeSchema = t.Intersect([TypeSchema, t.Object({})])

export const NameDirectionSchema = t.Intersect([TypeSchema, t.Object({})])

export const NamePrefixSchema = t.Intersect([TypeSchema, t.Object({})])

export const NameTypeSchema = t.Intersect([TypeSchema, t.Object({})])

export const NotFoundSchema = t.Object({
  code: t.Optional(t.String({ example: '404', description: 'The error code.' })),
  details: t.Optional(t.Array(ErrorDetailsSchema)),
  message: t.Optional(
    t.String({
      example: 'The specified resource was not found',
      description: 'The error message.',
    }),
  ),
  status: t.Optional(t.String({ example: 'NOT_FOUND', description: 'The error status.' })),
})

export const OrganisationAddressSchema = t.Intersect([
  AddressSchema,
  t.Object({
    addressType: t.Optional(
      t.UnionEnum(['Mailing', 'Principal Place of Business'], {
        description: 'The address type.',
        default: 'Principal Place of Business',
      }),
    ),
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1979-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  }),
])

export const OrganisationNameSchema = t.Object(
  {
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1928-03-03T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(ResourceIdSchema),
    name: t.Optional(
      t.String({ example: '321 Technology Ventures', description: "The organisation's name." }),
    ),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  },
  { description: 'The Organisation Name resource.' },
)

export const RegisteredIdentifierSchema = t.Object(
  {
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1979-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(ResourceIdSchema),
    identifier: t.Optional(
      t.String({ example: '123456789', description: 'The registered identifier.' }),
    ),
    identifierType: t.Optional(
      t.UnionEnum(['ACN', 'ABN'], {
        description: 'The registered identifier type.',
        default: 'ACN',
      }),
    ),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  },
  { description: 'The Registered Identifier resource.' },
)

export const OrganisationSchema = t.Object(
  {
    addresses: t.Optional(t.Array(OrganisationAddressSchema)),
    electronicAddresses: t.Optional(t.Array(ElectronicAddressSchema)),
    establishmentDate: t.Date({
      example: '1928-03-03',
      description:
        "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
    }),
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '1979-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(PartyIdSchema),
    legalEntityType: t.UnionEnum(['Company', 'Partnership', 'Trust', 'Joint Venture'], {
      description: "The organisation's legal entity type.",
      default: 'Company',
    }),
    names: t.Optional(t.Array(OrganisationNameSchema)),
    registeredIdentifiers: t.Optional(t.Array(RegisteredIdentifierSchema)),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  },
  { description: 'The Organisation resource.' },
)

export const RoleIdSchema = t.Intersect([ResourceIdSchema, t.String()])

export const PartyRoleSchema = t.Object(
  {
    fromDate: t.ReadonlyOptional(
      t.Date({
        example: '2016-01-13T09:05:06+10:00',
        description:
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(RoleIdSchema),
    partyRoleType: t.Optional(
      t.UnionEnum(['Director', 'Employee', 'Member', 'Partner', 'Trustee'], {
        description: "The party's role type.",
        default: 'Employee',
      }),
    ),
    relatedPartyId: PartyIdSchema,
    relatedPartyRoleType: t.Optional(
      t.UnionEnum(['Association', 'Company', 'Employer', 'Organisation', 'Partnership', 'Trust'], {
        description: "The related party's role type.",
        default: 'Employer',
      }),
    ),
    relationshipType: t.UnionEnum(
      ['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship'],
      { description: 'The relationship type.', default: 'Employment' },
    ),
    toDate: t.ReadonlyOptional(
      t.Date({
        example: '',
        description:
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        readOnly: true,
      }),
    ),
  },
  { description: 'The Party Role resource.' },
)

export const PermissionDeniedSchema = t.Object({
  code: t.Optional(t.String({ example: '403', description: 'The error code.' })),
  details: t.Optional(t.Array(ErrorDetailsSchema)),
  message: t.Optional(
    t.String({
      example: 'The client does not have sufficient permission',
      description: 'The error message.',
    }),
  ),
  status: t.Optional(t.String({ example: 'PERMISSION_DENIED', description: 'The error status.' })),
})

export const RegisteredIdentifierTypeSchema = t.Intersect([TypeSchema, t.Object({})])

export const RoleSchema = t.Object(
  {
    id: t.ReadonlyOptional(ResourceIdSchema),
    reciprocalRole: t.Optional(t.String({ description: 'The reciprocal role name.' })),
    reciprocalRoleDescription: t.Optional(
      t.String({ description: 'The reciprocal role description.' }),
    ),
    relationship: t.Optional(t.String({ description: 'The relationship name.' })),
    role: t.Optional(t.String({ description: 'The role name.' })),
    roleDescription: t.Optional(t.String({ description: 'The role description.' })),
  },
  { description: 'The Role Type resource.' },
)

export const UnauthenticatedSchema = t.Object({
  code: t.Optional(t.String({ example: '401', description: 'The error code.' })),
  details: t.Optional(ErrorDetailsSchema),
  message: t.Optional(
    t.String({
      example: 'Request not authenticated due to missing, invalid, or expired token',
      description: 'The error message.',
    }),
  ),
  status: t.Optional(t.String({ example: 'UNAUTHENTICATED', description: 'The error status.' })),
})
