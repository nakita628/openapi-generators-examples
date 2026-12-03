import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressIdSchema,
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  IndividualAddressSchema,
  IndividualNameSchema,
  IndividualSchema,
  LicenseSchema,
  PartyIdSchema,
  PartyRoleSchema,
  ResourceIdSchema,
  RoleIdSchema,
} from '../components'

const t = initTRPC.create()

export const individualsRouter = t.router({
  getIndividuals: t.procedure
    .input(type({ 'dateOfBirth?': 'string', 'placeOfBirth?': 'string' }))
    .output(type(IndividualSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividuals: t.procedure
    .input(IndividualSchema)
    .output(IndividualSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyId: t.procedure
    .input(type({ partyId: 'string' }))
    .output(IndividualSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyId: t.procedure
    .input(
      type({
        partyId: 'string',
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
      }),
    )
    .output(IndividualSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndividualsPartyId: t.procedure.input(type({ partyId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndividualsPartyIdAddresses: t.procedure
    .input(type({ partyId: 'string' }))
    .output(type(AddressSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividualsPartyIdAddresses: t.procedure
    .input(
      type({
        partyId: 'string',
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
      }),
    )
    .output(AddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdAddressesAddressId: t.procedure
    .input(type({ partyId: 'string', addressId: 'string' }))
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyIdAddressesAddressId: t.procedure
    .input(
      type({
        partyId: 'string',
        addressId: 'string',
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
      }),
    )
    .output(AddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndividualsPartyIdAddressesAddressId: t.procedure
    .input(type({ partyId: 'string', addressId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdBusinessNames: t.procedure
    .input(type({ partyId: 'string' }))
    .output(type(BusinessNameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividualsPartyIdBusinessNames: t.procedure
    .input(
      type({
        partyId: 'string',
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
      }),
    )
    .output(BusinessNameSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdBusinessNamesProductId: t.procedure
    .input(type({ partyId: 'string', productId: 'string' }))
    .output(BusinessNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyIdBusinessNamesProductId: t.procedure
    .input(
      type({
        partyId: 'string',
        productId: 'string',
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
      }),
    )
    .output(BusinessNameSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndividualsPartyIdBusinessNamesProductId: t.procedure
    .input(type({ partyId: 'string', productId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdElectronicAddresses: t.procedure
    .input(type({ partyId: 'string' }))
    .output(type(ElectronicAddressSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividualsPartyIdElectronicAddresses: t.procedure
    .input(
      type({
        partyId: 'string',
        'areaCode?': type('string').describe('The area code, for example, "02".'),
        'countryPrefix?': type('string').describe('The country prefix, for example, "61".'),
        'electronicAddressType?': type(
          "'Email' | 'Fax' | 'Landline' | 'Mobile' | 'Website'",
        ).describe('The electronic address type.'),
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
      }),
    )
    .output(ElectronicAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdElectronicAddressesAddressId: t.procedure
    .input(type({ partyId: 'string', addressId: 'string' }))
    .output(ElectronicAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyIdElectronicAddressesAddressId: t.procedure
    .input(
      type({
        partyId: 'string',
        addressId: 'string',
        'areaCode?': type('string').describe('The area code, for example, "02".'),
        'countryPrefix?': type('string').describe('The country prefix, for example, "61".'),
        'electronicAddressType?': type(
          "'Email' | 'Fax' | 'Landline' | 'Mobile' | 'Website'",
        ).describe('The electronic address type.'),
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
      }),
    )
    .output(ElectronicAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndividualsPartyIdElectronicAddressesAddressId: t.procedure
    .input(type({ partyId: 'string', addressId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdLicenses: t.procedure
    .input(type({ partyId: 'string' }))
    .output(type(LicenseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividualsPartyIdLicenses: t.procedure
    .input(
      type({
        partyId: 'string',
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
      }),
    )
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdLicensesProductId: t.procedure
    .input(type({ partyId: 'string', productId: 'string' }))
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyIdLicensesProductId: t.procedure
    .input(
      type({
        partyId: 'string',
        productId: 'string',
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
      }),
    )
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndividualsPartyIdLicensesProductId: t.procedure
    .input(type({ partyId: 'string', productId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdRoles: t.procedure
    .input(type({ partyId: 'string' }))
    .output(type(PartyRoleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividualsPartyIdRoles: t.procedure
    .input(
      type({
        partyId: 'string',
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': RoleIdSchema.describe("The resource's unique identifier."),
        'partyRoleType?': type(
          "'Director' | 'Employee' | 'Member' | 'Partner' | 'Trustee'",
        ).describe("The party's role type."),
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
      }),
    )
    .output(PartyRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdRolesRoleId: t.procedure
    .input(type({ partyId: 'string', roleId: 'string' }))
    .output(PartyRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyIdRolesRoleId: t.procedure
    .input(
      type({
        partyId: 'string',
        roleId: 'string',
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': RoleIdSchema.describe("The resource's unique identifier."),
        'partyRoleType?': type(
          "'Director' | 'Employee' | 'Member' | 'Partner' | 'Trustee'",
        ).describe("The party's role type."),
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
      }),
    )
    .output(PartyRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndividualsPartyIdRolesRoleId: t.procedure
    .input(type({ partyId: 'string', roleId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
