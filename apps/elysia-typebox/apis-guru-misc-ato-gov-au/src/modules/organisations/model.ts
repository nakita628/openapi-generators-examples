import { t, type UnwrapSchema } from 'elysia'
import {
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  LicenseSchema,
  OrganisationSchema,
  PartyRoleSchema,
} from '../../components/schemas'

export const OrganisationsModel = {
  getOrganisationsQuery: t.Object({
    registeredIdentifier: t.Optional(t.String()),
    identifier: t.Optional(t.String()),
  }),
  getOrganisationsHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsResponse200: t.Array(OrganisationSchema),
  postOrganisationsHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdParams: t.Object({ partyId: t.String() }),
  getOrganisationsByPartyIdHeaders: t.Object({ apikey: t.String() }),
  putOrganisationsByPartyIdParams: t.Object({ partyId: t.String() }),
  putOrganisationsByPartyIdHeaders: t.Object({ apikey: t.String() }),
  deleteOrganisationsByPartyIdParams: t.Object({ partyId: t.String() }),
  deleteOrganisationsByPartyIdHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdAddressesParams: t.Object({ partyId: t.String() }),
  getOrganisationsByPartyIdAddressesHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdAddressesResponse200: t.Array(AddressSchema),
  postOrganisationsByPartyIdAddressesParams: t.Object({ partyId: t.String() }),
  postOrganisationsByPartyIdAddressesHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  getOrganisationsByPartyIdAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  putOrganisationsByPartyIdAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  putOrganisationsByPartyIdAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  deleteOrganisationsByPartyIdAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  deleteOrganisationsByPartyIdAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdBusinessNamesParams: t.Object({ partyId: t.String() }),
  getOrganisationsByPartyIdBusinessNamesHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdBusinessNamesResponse200: t.Array(BusinessNameSchema),
  postOrganisationsByPartyIdBusinessNamesParams: t.Object({ partyId: t.String() }),
  postOrganisationsByPartyIdBusinessNamesHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdBusinessNamesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  getOrganisationsByPartyIdBusinessNamesByProductIdHeaders: t.Object({ apikey: t.String() }),
  putOrganisationsByPartyIdBusinessNamesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  putOrganisationsByPartyIdBusinessNamesByProductIdHeaders: t.Object({ apikey: t.String() }),
  deleteOrganisationsByPartyIdBusinessNamesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  deleteOrganisationsByPartyIdBusinessNamesByProductIdHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdElectronicAddressesParams: t.Object({ partyId: t.String() }),
  getOrganisationsByPartyIdElectronicAddressesHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdElectronicAddressesResponse200: t.Array(ElectronicAddressSchema),
  postOrganisationsByPartyIdElectronicAddressesParams: t.Object({ partyId: t.String() }),
  postOrganisationsByPartyIdElectronicAddressesHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdElectronicAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  getOrganisationsByPartyIdElectronicAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  putOrganisationsByPartyIdElectronicAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  putOrganisationsByPartyIdElectronicAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  deleteOrganisationsByPartyIdElectronicAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  deleteOrganisationsByPartyIdElectronicAddressesByAddressIdHeaders: t.Object({
    apikey: t.String(),
  }),
  getOrganisationsByPartyIdLicensesParams: t.Object({ partyId: t.String() }),
  getOrganisationsByPartyIdLicensesHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdLicensesResponse200: t.Array(LicenseSchema),
  postOrganisationsByPartyIdLicensesParams: t.Object({ partyId: t.String() }),
  postOrganisationsByPartyIdLicensesHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdLicensesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  getOrganisationsByPartyIdLicensesByProductIdHeaders: t.Object({ apikey: t.String() }),
  putOrganisationsByPartyIdLicensesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  putOrganisationsByPartyIdLicensesByProductIdHeaders: t.Object({ apikey: t.String() }),
  deleteOrganisationsByPartyIdLicensesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  deleteOrganisationsByPartyIdLicensesByProductIdHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdRolesParams: t.Object({ partyId: t.String() }),
  getOrganisationsByPartyIdRolesHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdRolesResponse200: t.Array(PartyRoleSchema),
  postOrganisationsByPartyIdRolesParams: t.Object({ partyId: t.String() }),
  postOrganisationsByPartyIdRolesHeaders: t.Object({ apikey: t.String() }),
  getOrganisationsByPartyIdRolesByRoleIdParams: t.Object({
    partyId: t.String(),
    roleId: t.String(),
  }),
  getOrganisationsByPartyIdRolesByRoleIdHeaders: t.Object({ apikey: t.String() }),
  putOrganisationsByPartyIdRolesByRoleIdParams: t.Object({
    partyId: t.String(),
    roleId: t.String(),
  }),
  putOrganisationsByPartyIdRolesByRoleIdHeaders: t.Object({ apikey: t.String() }),
  deleteOrganisationsByPartyIdRolesByRoleIdParams: t.Object({
    partyId: t.String(),
    roleId: t.String(),
  }),
  deleteOrganisationsByPartyIdRolesByRoleIdHeaders: t.Object({ apikey: t.String() }),
} as const

export type OrganisationsModel = {
  [k in keyof typeof OrganisationsModel]: UnwrapSchema<(typeof OrganisationsModel)[k]>
}
