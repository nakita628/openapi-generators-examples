import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .describe('The resource ID. Defaults to UUID v4')

export type ResourceId = typeof ResourceIdSchema.infer

export const AddressIdSchema = type(ResourceIdSchema).and('string')

export type AddressId = typeof AddressIdSchema.infer

export const AddressSchema = type({
  'city?': type('string').describe('The city.'),
  'country?': type('string').describe('The country.'),
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': AddressIdSchema.describe("The resource's unique identifier."),
  'line1?': type('string').describe('The address line 1.'),
  'line2?': type('string').describe('The address line 2.'),
  'line3?': type('string').describe('The address line 3.'),
  'name?': type('string').describe('The address name.'),
  'postalCode?': type('string').describe('The postal code.'),
  'suburb?': type('string').describe('The suburb.'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Address resource.')

export type Address = typeof AddressSchema.infer

export const TypeSchema = type({
  'description?': type('string').describe('The scheme value description.'),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'name?': type('string').describe('The scheme value.'),
}).describe('The Type resource.')

export type Type = typeof TypeSchema.infer

export const AddressTypeSchema = type(TypeSchema).and(type({}))

export type AddressType = typeof AddressTypeSchema.infer

export const BusinessNameSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'lifecycleState?': type(
    "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
  ).describe("The business name's lifecycle state."),
  'name?': type('string').describe('The business name.'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Business Name resource.')

export type BusinessName = typeof BusinessNameSchema.infer

export const BusinessNameLifecycleStateSchema = type(TypeSchema).and(type({}))

export type BusinessNameLifecycleState = typeof BusinessNameLifecycleStateSchema.infer

export const ElectronicAddressSchema = type({
  'areaCode?': type('string').describe('The area code, for example, "02".'),
  'countryPrefix?': type('string').describe('The country prefix, for example, "61".'),
  'electronicAddressType?': type("'Email' | 'Fax' | 'Landline' | 'Mobile' | 'Website'").describe(
    'The electronic address type.',
  ),
  'email?': type('string').describe(
    'The email address, for example, "robert.ferguson@ato.gov.au".',
  ),
  'extension?': type('string').describe('The extension number, for example, "4453".'),
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': AddressIdSchema.describe("The resource's unique identifier."),
  'number?': type('string').describe('The number, for example, "62164453".'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'url?': type('string').describe('The website address, for example, "https://ato.gov.au".'),
}).describe('The Electronic Address resource.')

export type ElectronicAddress = typeof ElectronicAddressSchema.infer

export const ElectronicAddressTypeSchema = type(TypeSchema).and(type({}))

export type ElectronicAddressType = typeof ElectronicAddressTypeSchema.infer

export const ErrorDetailsSchema = type({
  'code?': type('string').describe('The error code.'),
  'message?': type('string').describe('The error message.'),
  'target?': type('string').describe('The error target.'),
})

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const FailedPreconditionSchema = type({
  'code?': type('string').describe('The error code.'),
  'details?': type(ErrorDetailsSchema).array(),
  'message?': type('string').describe('The error message.'),
  'status?': type('string').describe('The error status.'),
})

export type FailedPrecondition = typeof FailedPreconditionSchema.infer

export const GenderSchema = type({
  'gender?': type('string').describe('The gender.'),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
}).describe('The Gender resource.')

export type Gender = typeof GenderSchema.infer

export const IndividualAddressSchema = type(AddressSchema).and(
  type({
    'addressType?': type(
      "'Mailing' | 'Principal Place of Business' | 'Principal Place of Residence'",
    ).describe('The address type.'),
    'fromDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
    ),
    'toDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
    ),
  }),
)

export type IndividualAddress = typeof IndividualAddressSchema.infer

export const PartyIdSchema = type(ResourceIdSchema).and('string')

export type PartyId = typeof PartyIdSchema.infer

export const IndividualNameSchema = type({
  'direction?': type("'left-to-right' | 'right-to-left'").describe(
    "The direction used to render the individual's name.",
  ),
  'familyName?': type('string').describe("The individual's family name."),
  'formalSalutation?': type('string').describe(
    'The individual\'s formal salutation, for example, "Mr William Smith".',
  ),
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'givenName?': type('string').describe("The individual's given name."),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'informalSalutation?': type('string').describe(
    'The individual\'s informal salutation, for example, "Bill".',
  ),
  'middleName?': type('string').describe("The individual's middle name."),
  'namePrefix?': type("'Mr' | 'Ms'").describe("The individual's name prefix."),
  'nameSuffix?': type('string').describe(
    'The individual\'s name suffix, for example, "Jr" or "Sr".',
  ),
  'nameType?': type("'Alias' | 'Principal Name'").describe('The name type.'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Individual Name resource.')

export type IndividualName = typeof IndividualNameSchema.infer

export const IndividualSchema = type({
  'addresses?': type(IndividualAddressSchema).array(),
  dateOfBirth: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The individual's date of birth, for example, `1979-01-13` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
  ),
  'electronicAddresses?': type(ElectronicAddressSchema).array(),
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'gender?': type("'Female' | 'Male' | 'Not Applicable' | 'Not Known'").describe(
    "The individual's gender.",
  ),
  'id?': PartyIdSchema.describe("The party's unique identifier."),
  'names?': type(IndividualNameSchema).array(),
  placeOfBirth: type('string').describe(
    "The individual's place of birth, for example, `Tamworth`.",
  ),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Individual resource.')

export type Individual = typeof IndividualSchema.infer

export const InvalidArgumentSchema = type({
  'code?': type('string').describe('The error code.'),
  'details?': type(ErrorDetailsSchema).array(),
  'message?': type('string').describe('The error message.'),
  'status?': type('string').describe('The error status.'),
})

export type InvalidArgument = typeof InvalidArgumentSchema.infer

export const LegalEntityTypeSchema = type(TypeSchema).and(type({}))

export type LegalEntityType = typeof LegalEntityTypeSchema.infer

export const LicenseSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'licenseType?': type("'Australian Financial Services License' | 'License 2B'").describe(
    'The license type.',
  ),
  'lifecycleState?': type(
    "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
  ).describe("The business name's lifecycle state."),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The License resource.')

export type License = typeof LicenseSchema.infer

export const LicenseLifecycleStateSchema = type(TypeSchema).and(type({}))

export type LicenseLifecycleState = typeof LicenseLifecycleStateSchema.infer

export const LicenseTypeSchema = type(TypeSchema).and(type({}))

export type LicenseType = typeof LicenseTypeSchema.infer

export const NameDirectionSchema = type(TypeSchema).and(type({}))

export type NameDirection = typeof NameDirectionSchema.infer

export const NamePrefixSchema = type(TypeSchema).and(type({}))

export type NamePrefix = typeof NamePrefixSchema.infer

export const NameTypeSchema = type(TypeSchema).and(type({}))

export type NameType = typeof NameTypeSchema.infer

export const NotFoundSchema = type({
  'code?': type('string').describe('The error code.'),
  'details?': type(ErrorDetailsSchema).array(),
  'message?': type('string').describe('The error message.'),
  'status?': type('string').describe('The error status.'),
})

export type NotFound = typeof NotFoundSchema.infer

export const OrganisationAddressSchema = type(AddressSchema).and(
  type({
    'addressType?': type("'Mailing' | 'Principal Place of Business'").describe('The address type.'),
    'fromDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
    ),
    'toDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
    ),
  }),
)

export type OrganisationAddress = typeof OrganisationAddressSchema.infer

export const OrganisationNameSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'name?': type('string').describe("The organisation's name."),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Organisation Name resource.')

export type OrganisationName = typeof OrganisationNameSchema.infer

export const RegisteredIdentifierSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'identifier?': type('string').describe('The registered identifier.'),
  'identifierType?': type("'ACN' | 'ABN'").describe('The registered identifier type.'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Registered Identifier resource.')

export type RegisteredIdentifier = typeof RegisteredIdentifierSchema.infer

export const OrganisationSchema = type({
  'addresses?': type(OrganisationAddressSchema).array(),
  'electronicAddresses?': type(ElectronicAddressSchema).array(),
  establishmentDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
  ),
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': PartyIdSchema.describe("The party's unique identifier."),
  legalEntityType: type("'Company' | 'Partnership' | 'Trust' | 'Joint Venture'").describe(
    "The organisation's legal entity type.",
  ),
  'names?': type(OrganisationNameSchema).array(),
  'registeredIdentifiers?': type(RegisteredIdentifierSchema).array(),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Organisation resource.')

export type Organisation = typeof OrganisationSchema.infer

export const RoleIdSchema = type(ResourceIdSchema).and('string')

export type RoleId = typeof RoleIdSchema.infer

export const PartyRoleSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': RoleIdSchema.describe("The resource's unique identifier."),
  'partyRoleType?': type("'Director' | 'Employee' | 'Member' | 'Partner' | 'Trustee'").describe(
    "The party's role type.",
  ),
  relatedPartyId: PartyIdSchema.describe("The related party's unique identifier."),
  'relatedPartyRoleType?': type(
    "'Association' | 'Company' | 'Employer' | 'Organisation' | 'Partnership' | 'Trust'",
  ).describe("The related party's role type."),
  relationshipType: type(
    "'Directorship' | 'Employment' | 'Membership' | 'Partnership' | 'Trusteeship'",
  ).describe('The relationship type.'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Party Role resource.')

export type PartyRole = typeof PartyRoleSchema.infer

export const PermissionDeniedSchema = type({
  'code?': type('string').describe('The error code.'),
  'details?': type(ErrorDetailsSchema).array(),
  'message?': type('string').describe('The error message.'),
  'status?': type('string').describe('The error status.'),
})

export type PermissionDenied = typeof PermissionDeniedSchema.infer

export const RegisteredIdentifierTypeSchema = type(TypeSchema).and(type({}))

export type RegisteredIdentifierType = typeof RegisteredIdentifierTypeSchema.infer

export const RoleSchema = type({
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'reciprocalRole?': type('string').describe('The reciprocal role name.'),
  'reciprocalRoleDescription?': type('string').describe('The reciprocal role description.'),
  'relationship?': type('string').describe('The relationship name.'),
  'role?': type('string').describe('The role name.'),
  'roleDescription?': type('string').describe('The role description.'),
}).describe('The Role Type resource.')

export type Role = typeof RoleSchema.infer

export const UnauthenticatedSchema = type({
  'code?': type('string').describe('The error code.'),
  'details?': ErrorDetailsSchema,
  'message?': type('string').describe('The error message.'),
  'status?': type('string').describe('The error status.'),
})

export type Unauthenticated = typeof UnauthenticatedSchema.infer

export const AddressIdParamsSchema = type('string')
export const ApiKeyParamsSchema = type('string')
export const DateOfBirthParamsSchema = type('string')
export const IdentifierParamsSchema = type('string')
export const PartyIdParamsSchema = type('string')
export const PlaceOfBirthParamsSchema = type('string')
export const ProductIdParamsSchema = type('string')
export const RegisteredIdentifierParamsSchema = type('string')
export const RoleIdParamsSchema = type('string')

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
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(BusinessNameSchema).array()['~standard'] },
})

export const getClassificationsAddressTypesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(AddressTypeSchema).array()['~standard'] },
})

export const getClassificationsBusinessNameLifecycleStatesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(BusinessNameLifecycleStateSchema).array()['~standard'] },
})

export const getClassificationsElectronicAddressTypesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(ElectronicAddressTypeSchema).array()['~standard'] },
})

export const getClassificationsGendersHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(GenderSchema).array()['~standard'] },
})

export const getClassificationsLegalEntityTypesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(LegalEntityTypeSchema).array()['~standard'] },
})

export const getClassificationsLicenseLifecycleStatesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(LicenseLifecycleStateSchema).array()['~standard'] },
})

export const getClassificationsLicenseTypesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(LicenseTypeSchema).array()['~standard'] },
})

export const getClassificationsNameDirectionsHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(NameDirectionSchema).array()['~standard'] },
})

export const getClassificationsNamePrefixesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(NamePrefixSchema).array()['~standard'] },
})

export const getClassificationsNameTypesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(NameTypeSchema).array()['~standard'] },
})

export const getClassificationsRegisteredIdentifierTypesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(RegisteredIdentifierTypeSchema).array()['~standard'] },
})

export const getClassificationsRolesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(RoleSchema).array()['~standard'] },
})

export const getIndividualsHandler = defineHandler({
  query: {
    '~standard': type({ 'dateOfBirth?': 'string', 'placeOfBirth?': 'string' })['~standard'],
  },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(IndividualSchema).array()['~standard'] },
})

export const postIndividualsHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': IndividualSchema['~standard'] },
  response: { '~standard': IndividualSchema['~standard'] },
})

export const getIndividualsPartyIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': IndividualSchema['~standard'] },
})

export const putIndividualsPartyIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': IndividualSchema['~standard'] },
  response: { '~standard': IndividualSchema['~standard'] },
})

export const deleteIndividualsPartyIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getIndividualsPartyIdAddressesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(AddressSchema).array()['~standard'] },
})

export const postIndividualsPartyIdAddressesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': AddressSchema['~standard'] },
  response: { '~standard': AddressSchema['~standard'] },
})

export const getIndividualsPartyIdAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': AddressSchema['~standard'] },
})

export const putIndividualsPartyIdAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': AddressSchema['~standard'] },
  response: { '~standard': AddressSchema['~standard'] },
})

export const deleteIndividualsPartyIdAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getIndividualsPartyIdBusinessNamesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(BusinessNameSchema).array()['~standard'] },
})

export const postIndividualsPartyIdBusinessNamesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': BusinessNameSchema['~standard'] },
  response: { '~standard': BusinessNameSchema['~standard'] },
})

export const getIndividualsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': BusinessNameSchema['~standard'] },
})

export const putIndividualsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': BusinessNameSchema['~standard'] },
  response: { '~standard': BusinessNameSchema['~standard'] },
})

export const deleteIndividualsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getIndividualsPartyIdElectronicAddressesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(ElectronicAddressSchema).array()['~standard'] },
})

export const postIndividualsPartyIdElectronicAddressesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': ElectronicAddressSchema['~standard'] },
  response: { '~standard': ElectronicAddressSchema['~standard'] },
})

export const getIndividualsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': ElectronicAddressSchema['~standard'] },
})

export const putIndividualsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': ElectronicAddressSchema['~standard'] },
  response: { '~standard': ElectronicAddressSchema['~standard'] },
})

export const deleteIndividualsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getIndividualsPartyIdLicensesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(LicenseSchema).array()['~standard'] },
})

export const postIndividualsPartyIdLicensesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': LicenseSchema['~standard'] },
  response: { '~standard': LicenseSchema['~standard'] },
})

export const getIndividualsPartyIdLicensesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': LicenseSchema['~standard'] },
})

export const putIndividualsPartyIdLicensesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': LicenseSchema['~standard'] },
  response: { '~standard': LicenseSchema['~standard'] },
})

export const deleteIndividualsPartyIdLicensesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getIndividualsPartyIdRolesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(PartyRoleSchema).array()['~standard'] },
})

export const postIndividualsPartyIdRolesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': PartyRoleSchema['~standard'] },
  response: { '~standard': PartyRoleSchema['~standard'] },
})

export const getIndividualsPartyIdRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', roleId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': PartyRoleSchema['~standard'] },
})

export const putIndividualsPartyIdRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', roleId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': PartyRoleSchema['~standard'] },
  response: { '~standard': PartyRoleSchema['~standard'] },
})

export const deleteIndividualsPartyIdRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', roleId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getLicensesHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(LicenseSchema).array()['~standard'] },
})

export const getOrganisationsHandler = defineHandler({
  query: {
    '~standard': type({ 'registeredIdentifier?': 'string', 'identifier?': 'string' })['~standard'],
  },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(OrganisationSchema).array()['~standard'] },
})

export const postOrganisationsHandler = defineHandler({
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': OrganisationSchema['~standard'] },
  response: { '~standard': OrganisationSchema['~standard'] },
})

export const getOrganisationsPartyIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': OrganisationSchema['~standard'] },
})

export const putOrganisationsPartyIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': OrganisationSchema['~standard'] },
  response: { '~standard': OrganisationSchema['~standard'] },
})

export const deleteOrganisationsPartyIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getOrganisationsPartyIdAddressesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(AddressSchema).array()['~standard'] },
})

export const postOrganisationsPartyIdAddressesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': AddressSchema['~standard'] },
  response: { '~standard': AddressSchema['~standard'] },
})

export const getOrganisationsPartyIdAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': AddressSchema['~standard'] },
})

export const putOrganisationsPartyIdAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': AddressSchema['~standard'] },
  response: { '~standard': AddressSchema['~standard'] },
})

export const deleteOrganisationsPartyIdAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getOrganisationsPartyIdBusinessNamesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(BusinessNameSchema).array()['~standard'] },
})

export const postOrganisationsPartyIdBusinessNamesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': BusinessNameSchema['~standard'] },
  response: { '~standard': BusinessNameSchema['~standard'] },
})

export const getOrganisationsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': BusinessNameSchema['~standard'] },
})

export const putOrganisationsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': BusinessNameSchema['~standard'] },
  response: { '~standard': BusinessNameSchema['~standard'] },
})

export const deleteOrganisationsPartyIdBusinessNamesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getOrganisationsPartyIdElectronicAddressesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(ElectronicAddressSchema).array()['~standard'] },
})

export const postOrganisationsPartyIdElectronicAddressesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': ElectronicAddressSchema['~standard'] },
  response: { '~standard': ElectronicAddressSchema['~standard'] },
})

export const getOrganisationsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': ElectronicAddressSchema['~standard'] },
})

export const putOrganisationsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': ElectronicAddressSchema['~standard'] },
  response: { '~standard': ElectronicAddressSchema['~standard'] },
})

export const deleteOrganisationsPartyIdElectronicAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', addressId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getOrganisationsPartyIdLicensesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(LicenseSchema).array()['~standard'] },
})

export const postOrganisationsPartyIdLicensesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': LicenseSchema['~standard'] },
  response: { '~standard': LicenseSchema['~standard'] },
})

export const getOrganisationsPartyIdLicensesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': LicenseSchema['~standard'] },
})

export const putOrganisationsPartyIdLicensesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': LicenseSchema['~standard'] },
  response: { '~standard': LicenseSchema['~standard'] },
})

export const deleteOrganisationsPartyIdLicensesProductIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', productId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})

export const getOrganisationsPartyIdRolesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': type(PartyRoleSchema).array()['~standard'] },
})

export const postOrganisationsPartyIdRolesHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': PartyRoleSchema['~standard'] },
  response: { '~standard': PartyRoleSchema['~standard'] },
})

export const getOrganisationsPartyIdRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', roleId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  response: { '~standard': PartyRoleSchema['~standard'] },
})

export const putOrganisationsPartyIdRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', roleId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
  json: { '~standard': PartyRoleSchema['~standard'] },
  response: { '~standard': PartyRoleSchema['~standard'] },
})

export const deleteOrganisationsPartyIdRolesRoleIdHandler = defineHandler({
  param: { '~standard': type({ partyId: 'string', roleId: 'string' })['~standard'] },
  header: { '~standard': type({ apikey: 'string' })['~standard'] },
})
