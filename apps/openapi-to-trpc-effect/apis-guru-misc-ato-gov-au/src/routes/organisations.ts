import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddressIdSchema,
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  LicenseSchema,
  OrganisationAddressSchema,
  OrganisationNameSchema,
  OrganisationSchema,
  PartyIdSchema,
  PartyRoleSchema,
  RegisteredIdentifierSchema,
  ResourceIdSchema,
  RoleIdSchema,
} from '../components'

const t = initTRPC.create()

export const organisationsRouter = t.router({
  getOrganisations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registeredIdentifier: Schema.optionalKey(Schema.String),
          identifier: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganisationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisations: t.procedure
    .input(Schema.toStandardSchemaV1(OrganisationSchema))
    .output(Schema.toStandardSchemaV1(OrganisationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganisationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          addresses: Schema.optionalKey(Schema.Array(OrganisationAddressSchema)),
          electronicAddresses: Schema.optionalKey(Schema.Array(ElectronicAddressSchema)),
          establishmentDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description:
              "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
            jsonSchemaExamples: ['1928-03-03'],
          }),
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            PartyIdSchema.annotate({
              description: "The party's unique identifier.",
              readOnly: true,
            }),
          ),
          legalEntityType: Schema.Literals(['Company', 'Partnership', 'Trust', 'Joint Venture'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Company')))
            .annotate({ description: "The organisation's legal entity type." }),
          names: Schema.optionalKey(Schema.Array(OrganisationNameSchema)),
          registeredIdentifiers: Schema.optionalKey(Schema.Array(RegisteredIdentifierSchema)),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganisationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdAddresses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AddressSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          city: Schema.optionalKey(
            Schema.String.annotate({ description: 'The city.', jsonSchemaExamples: ['Canberra'] }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country.',
              jsonSchemaExamples: ['Australia'],
            }),
          ),
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            AddressIdSchema.annotate({
              description: "The resource's unique identifier.",
              readOnly: true,
            }),
          ),
          line1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address line 1.',
              jsonSchemaExamples: ['Level 7'],
            }),
          ),
          line2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address line 2.',
              jsonSchemaExamples: ['21 Genge Street'],
            }),
          ),
          line3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address line 3.',
              jsonSchemaExamples: [''],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address name.',
              jsonSchemaExamples: ['Kembery Building'],
            }),
          ),
          postalCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The postal code.',
              jsonSchemaExamples: ['2601'],
            }),
          ),
          suburb: Schema.optionalKey(
            Schema.String.annotate({ description: 'The suburb.', jsonSchemaExamples: ['Civic'] }),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          addressId: Schema.String,
          city: Schema.optionalKey(
            Schema.String.annotate({ description: 'The city.', jsonSchemaExamples: ['Canberra'] }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country.',
              jsonSchemaExamples: ['Australia'],
            }),
          ),
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            AddressIdSchema.annotate({
              description: "The resource's unique identifier.",
              readOnly: true,
            }),
          ),
          line1: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address line 1.',
              jsonSchemaExamples: ['Level 7'],
            }),
          ),
          line2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address line 2.',
              jsonSchemaExamples: ['21 Genge Street'],
            }),
          ),
          line3: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address line 3.',
              jsonSchemaExamples: [''],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address name.',
              jsonSchemaExamples: ['Kembery Building'],
            }),
          ),
          postalCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The postal code.',
              jsonSchemaExamples: ['2601'],
            }),
          ),
          suburb: Schema.optionalKey(
            Schema.String.annotate({ description: 'The suburb.', jsonSchemaExamples: ['Civic'] }),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdBusinessNames: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BusinessNameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdBusinessNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            ResourceIdSchema.annotate({
              description: "The resource's unique identifier.",
              readOnly: true,
            }),
          ),
          lifecycleState: Schema.Literals([
            'Approved',
            'Expired',
            'Issued',
            'Pending Approval',
            'Suspended',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Pending Approval')))
            .annotate({ description: "The business name's lifecycle state." }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The business name.',
              jsonSchemaExamples: ['XYZ Technology Ventures'],
            }),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessNameSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdBusinessNamesProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdBusinessNamesProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          productId: Schema.String,
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            ResourceIdSchema.annotate({
              description: "The resource's unique identifier.",
              readOnly: true,
            }),
          ),
          lifecycleState: Schema.Literals([
            'Approved',
            'Expired',
            'Issued',
            'Pending Approval',
            'Suspended',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Pending Approval')))
            .annotate({ description: "The business name's lifecycle state." }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The business name.',
              jsonSchemaExamples: ['XYZ Technology Ventures'],
            }),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BusinessNameSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdBusinessNamesProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdElectronicAddresses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ElectronicAddressSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdElectronicAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          areaCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The area code, for example, "02".',
              jsonSchemaExamples: ['02'],
            }),
          ),
          countryPrefix: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country prefix, for example, "61".',
              jsonSchemaExamples: ['61'],
            }),
          ),
          electronicAddressType: Schema.Literals(['Email', 'Fax', 'Landline', 'Mobile', 'Website'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Landline')))
            .annotate({ description: 'The electronic address type.' }),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address, for example, "robert.ferguson@ato.gov.au".',
              jsonSchemaExamples: [''],
            }),
          ),
          extension: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The extension number, for example, "4453".',
              jsonSchemaExamples: [''],
            }),
          ),
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            AddressIdSchema.annotate({
              description: "The resource's unique identifier.",
              readOnly: true,
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The number, for example, "62164453".',
              jsonSchemaExamples: ['62164453'],
            }),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The website address, for example, "https://ato.gov.au".',
              jsonSchemaExamples: [''],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ElectronicAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdElectronicAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ElectronicAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdElectronicAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          addressId: Schema.String,
          areaCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The area code, for example, "02".',
              jsonSchemaExamples: ['02'],
            }),
          ),
          countryPrefix: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country prefix, for example, "61".',
              jsonSchemaExamples: ['61'],
            }),
          ),
          electronicAddressType: Schema.Literals(['Email', 'Fax', 'Landline', 'Mobile', 'Website'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Landline')))
            .annotate({ description: 'The electronic address type.' }),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address, for example, "robert.ferguson@ato.gov.au".',
              jsonSchemaExamples: [''],
            }),
          ),
          extension: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The extension number, for example, "4453".',
              jsonSchemaExamples: [''],
            }),
          ),
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            AddressIdSchema.annotate({
              description: "The resource's unique identifier.",
              readOnly: true,
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The number, for example, "62164453".',
              jsonSchemaExamples: ['62164453'],
            }),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The website address, for example, "https://ato.gov.au".',
              jsonSchemaExamples: [''],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ElectronicAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdElectronicAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, addressId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdLicenses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(LicenseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdLicenses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            ResourceIdSchema.annotate({
              description: "The resource's unique identifier.",
              readOnly: true,
            }),
          ),
          licenseType: Schema.Literals(['Australian Financial Services License', 'License 2B'])
            .pipe(
              Schema.withDecodingDefault(Effect.succeed('Australian Financial Services License')),
            )
            .annotate({ description: 'The license type.' }),
          lifecycleState: Schema.Literals([
            'Approved',
            'Expired',
            'Issued',
            'Pending Approval',
            'Suspended',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Pending Approval')))
            .annotate({ description: "The business name's lifecycle state." }),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdLicensesProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdLicensesProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          productId: Schema.String,
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['1979-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            ResourceIdSchema.annotate({
              description: "The resource's unique identifier.",
              readOnly: true,
            }),
          ),
          licenseType: Schema.Literals(['Australian Financial Services License', 'License 2B'])
            .pipe(
              Schema.withDecodingDefault(Effect.succeed('Australian Financial Services License')),
            )
            .annotate({ description: 'The license type.' }),
          lifecycleState: Schema.Literals([
            'Approved',
            'Expired',
            'Issued',
            'Pending Approval',
            'Suspended',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Pending Approval')))
            .annotate({ description: "The business name's lifecycle state." }),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdLicensesProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partyId: Schema.String, productId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdRoles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PartyRoleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['2016-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            RoleIdSchema.annotate({
              description: "The resource's unique identifier.",
              readOnly: true,
            }),
          ),
          partyRoleType: Schema.Literals(['Director', 'Employee', 'Member', 'Partner', 'Trustee'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Employee')))
            .annotate({ description: "The party's role type." }),
          relatedPartyId: PartyIdSchema.annotate({
            description: "The related party's unique identifier.",
          }),
          relatedPartyRoleType: Schema.Literals([
            'Association',
            'Company',
            'Employer',
            'Organisation',
            'Partnership',
            'Trust',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Employer')))
            .annotate({ description: "The related party's role type." }),
          relationshipType: Schema.Literals([
            'Directorship',
            'Employment',
            'Membership',
            'Partnership',
            'Trusteeship',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Employment')))
            .annotate({ description: 'The relationship type.' }),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartyRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(PartyRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.String,
          roleId: Schema.String,
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: ['2016-01-13T09:05:06+10:00'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            RoleIdSchema.annotate({
              description: "The resource's unique identifier.",
              readOnly: true,
            }),
          ),
          partyRoleType: Schema.Literals(['Director', 'Employee', 'Member', 'Partner', 'Trustee'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Employee')))
            .annotate({ description: "The party's role type." }),
          relatedPartyId: PartyIdSchema.annotate({
            description: "The related party's unique identifier.",
          }),
          relatedPartyRoleType: Schema.Literals([
            'Association',
            'Company',
            'Employer',
            'Organisation',
            'Partnership',
            'Trust',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Employer')))
            .annotate({ description: "The related party's role type." }),
          relationshipType: Schema.Literals([
            'Directorship',
            'Employment',
            'Membership',
            'Partnership',
            'Trusteeship',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Employment')))
            .annotate({ description: 'The relationship type.' }),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
              jsonSchemaExamples: [''],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartyRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ partyId: Schema.String, roleId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
