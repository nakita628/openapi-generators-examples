import { t, type UnwrapSchema } from 'elysia'
import {
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  IndividualSchema,
  LicenseSchema,
  PartyRoleSchema,
} from '../../components/schemas'

export const IndividualsModel = {
  getIndividualsQuery: t.Object({
    dateOfBirth: t.Optional(t.String()),
    placeOfBirth: t.Optional(t.String()),
  }),
  getIndividualsHeaders: t.Object({ apikey: t.String() }),
  getIndividualsResponse200: t.Array(IndividualSchema),
  postIndividualsHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdParams: t.Object({ partyId: t.String() }),
  getIndividualsByPartyIdHeaders: t.Object({ apikey: t.String() }),
  putIndividualsByPartyIdParams: t.Object({ partyId: t.String() }),
  putIndividualsByPartyIdHeaders: t.Object({ apikey: t.String() }),
  deleteIndividualsByPartyIdParams: t.Object({ partyId: t.String() }),
  deleteIndividualsByPartyIdHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdAddressesParams: t.Object({ partyId: t.String() }),
  getIndividualsByPartyIdAddressesHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdAddressesResponse200: t.Array(AddressSchema),
  postIndividualsByPartyIdAddressesParams: t.Object({ partyId: t.String() }),
  postIndividualsByPartyIdAddressesHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  getIndividualsByPartyIdAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  putIndividualsByPartyIdAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  putIndividualsByPartyIdAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  deleteIndividualsByPartyIdAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  deleteIndividualsByPartyIdAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdBusinessNamesParams: t.Object({ partyId: t.String() }),
  getIndividualsByPartyIdBusinessNamesHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdBusinessNamesResponse200: t.Array(BusinessNameSchema),
  postIndividualsByPartyIdBusinessNamesParams: t.Object({ partyId: t.String() }),
  postIndividualsByPartyIdBusinessNamesHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdBusinessNamesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  getIndividualsByPartyIdBusinessNamesByProductIdHeaders: t.Object({ apikey: t.String() }),
  putIndividualsByPartyIdBusinessNamesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  putIndividualsByPartyIdBusinessNamesByProductIdHeaders: t.Object({ apikey: t.String() }),
  deleteIndividualsByPartyIdBusinessNamesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  deleteIndividualsByPartyIdBusinessNamesByProductIdHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdElectronicAddressesParams: t.Object({ partyId: t.String() }),
  getIndividualsByPartyIdElectronicAddressesHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdElectronicAddressesResponse200: t.Array(ElectronicAddressSchema),
  postIndividualsByPartyIdElectronicAddressesParams: t.Object({ partyId: t.String() }),
  postIndividualsByPartyIdElectronicAddressesHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdElectronicAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  getIndividualsByPartyIdElectronicAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  putIndividualsByPartyIdElectronicAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  putIndividualsByPartyIdElectronicAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  deleteIndividualsByPartyIdElectronicAddressesByAddressIdParams: t.Object({
    partyId: t.String(),
    addressId: t.String(),
  }),
  deleteIndividualsByPartyIdElectronicAddressesByAddressIdHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdLicensesParams: t.Object({ partyId: t.String() }),
  getIndividualsByPartyIdLicensesHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdLicensesResponse200: t.Array(LicenseSchema),
  postIndividualsByPartyIdLicensesParams: t.Object({ partyId: t.String() }),
  postIndividualsByPartyIdLicensesHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdLicensesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  getIndividualsByPartyIdLicensesByProductIdHeaders: t.Object({ apikey: t.String() }),
  putIndividualsByPartyIdLicensesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  putIndividualsByPartyIdLicensesByProductIdHeaders: t.Object({ apikey: t.String() }),
  deleteIndividualsByPartyIdLicensesByProductIdParams: t.Object({
    partyId: t.String(),
    productId: t.String(),
  }),
  deleteIndividualsByPartyIdLicensesByProductIdHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdRolesParams: t.Object({ partyId: t.String() }),
  getIndividualsByPartyIdRolesHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdRolesResponse200: t.Array(PartyRoleSchema),
  postIndividualsByPartyIdRolesParams: t.Object({ partyId: t.String() }),
  postIndividualsByPartyIdRolesHeaders: t.Object({ apikey: t.String() }),
  getIndividualsByPartyIdRolesByRoleIdParams: t.Object({ partyId: t.String(), roleId: t.String() }),
  getIndividualsByPartyIdRolesByRoleIdHeaders: t.Object({ apikey: t.String() }),
  putIndividualsByPartyIdRolesByRoleIdParams: t.Object({ partyId: t.String(), roleId: t.String() }),
  putIndividualsByPartyIdRolesByRoleIdHeaders: t.Object({ apikey: t.String() }),
  deleteIndividualsByPartyIdRolesByRoleIdParams: t.Object({
    partyId: t.String(),
    roleId: t.String(),
  }),
  deleteIndividualsByPartyIdRolesByRoleIdHeaders: t.Object({ apikey: t.String() }),
} as const

export type IndividualsModel = {
  [k in keyof typeof IndividualsModel]: UnwrapSchema<(typeof IndividualsModel)[k]>
}
