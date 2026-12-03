import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProspectSchema, SchemaSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiStorageProfileSystemProfiles: t.procedure
    .input(
      type({
        'ttl?': 'number.integer',
        'birthDate?': type('string').describe("Client's birth date in ISO 8601 format."),
        document: type('string').describe("Client's document."),
        documentType: type('string').describe('Type of document informed in `document`.'),
        email: type('string').describe("Client's email address."),
        firstName: type('string').describe("Client's first name."),
        lastName: type('string').describe("Client's last name."),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiStorageProfileSystemProfilesSchema: t.procedure
    .input(SchemaSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(type({ profileId: 'string', 'alternativeKey?': 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(type({ profileId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(
      type({
        profileId: 'string',
        'alternativeKey?': 'string',
        'ttl?': 'number.integer',
        'birthDate?': 'unknown',
        'document?': 'unknown',
        'documentType?': 'unknown',
        'email?': 'unknown',
        'firstName?': 'unknown',
        'lastName?': 'unknown',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddresses: t.procedure
    .input(type({ profileId: 'string', 'alternativeKey?': 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProfilesProfileIdAddresses: t.procedure
    .input(
      type({
        profileId: 'string',
        'alternativeKey?': 'string',
        administrativeAreaLevel1: type('string').describe(
          'Name of administrative area, such as the state or province.',
        ),
        'countryCode?': type('string').describe('Two letter country code.'),
        countryName: type('string').describe('Name of the address country.'),
        locality: type('string').describe('Name of address locality, such as the city.'),
        localityAreaLevel1: type('string').describe(
          'Name of the address locality area, such as the neighborhood or district.',
        ),
        postalCode: type('string').describe('Address postal code.'),
        route: type('string').describe('Address route or street name.'),
        streetNumber: type('string').describe('Address street number.'),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesUnmask: t.procedure
    .input(type({ profileId: 'string', 'alternativeKey?': 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(type({ profileId: 'string', addressId: 'string', 'alternativeKey?': 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(type({ profileId: 'string', addressId: 'string', 'alternativeKey?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(
      type({
        profileId: 'string',
        addressId: 'string',
        'alternativeKey?': 'string',
        'administrativeAreaLevel1?': 'unknown',
        'countryCode?': 'unknown',
        'countryName?': 'unknown',
        'locality?': 'unknown',
        'localityAreaLevel1?': 'unknown',
        'postalCode?': 'unknown',
        'route?': 'unknown',
        'streetNumber?': 'unknown',
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmask: t.procedure
    .input(
      type({
        profileId: 'string',
        addressId: 'string',
        reason: 'string',
        'alternativeKey?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionId: t.procedure
    .input(
      type({
        profileId: 'string',
        addressId: 'string',
        addressVersionId: 'string',
        reason: 'string',
        'alternativeKey?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmask:
    t.procedure
      .input(
        type({
          profileId: 'string',
          addressId: 'string',
          addressVersionId: 'string',
          reason: 'string',
          'alternativeKey?': 'string',
        }),
      )
      .output(type({}))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(type({ profileId: 'string', 'alternativeKey?': 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(type({ profileId: 'string', 'alternativeKey?': 'string', body: 'unknown' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(type({ profileId: 'string', 'alternativeKey?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(type({ profileId: 'string', 'alternativeKey?': 'string', body: 'unknown' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmask: t.procedure
    .input(type({ profileId: 'string' }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdUnmask: t.procedure
    .input(type({ profileId: 'string', reason: 'string', 'alternativeKey?': 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionId: t.procedure
    .input(type({ profileId: 'string', profileVersionId: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmask: t.procedure
    .input(type({ profileId: 'string', profileVersionId: 'string', reason: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProspects: t.procedure
    .input(ProspectSchema)
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(type({ prospectId: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(type({ prospectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(type({ prospectId: 'string', body: 'unknown' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProspectsProspectIdUnmask: t.procedure
    .input(type({ prospectId: 'string', reason: 'string' }))
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
