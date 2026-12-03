import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressTypeSchema,
  BusinessNameLifecycleStateSchema,
  ElectronicAddressTypeSchema,
  GenderSchema,
  LegalEntityTypeSchema,
  LicenseLifecycleStateSchema,
  LicenseTypeSchema,
  NameDirectionSchema,
  NamePrefixSchema,
  NameTypeSchema,
  RegisteredIdentifierTypeSchema,
  RoleSchema,
} from '../components'

const t = initTRPC.create()

export const classificationsRouter = t.router({
  getClassificationsAddressTypes: t.procedure.output(type(AddressTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClassificationsBusinessNameLifecycleStates: t.procedure
    .output(type(BusinessNameLifecycleStateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationsElectronicAddressTypes: t.procedure
    .output(type(ElectronicAddressTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationsGenders: t.procedure.output(type(GenderSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClassificationsLegalEntityTypes: t.procedure
    .output(type(LegalEntityTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationsLicenseLifecycleStates: t.procedure
    .output(type(LicenseLifecycleStateSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationsLicenseTypes: t.procedure.output(type(LicenseTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClassificationsNameDirections: t.procedure
    .output(type(NameDirectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationsNamePrefixes: t.procedure.output(type(NamePrefixSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClassificationsNameTypes: t.procedure.output(type(NameTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClassificationsRegisteredIdentifierTypes: t.procedure
    .output(type(RegisteredIdentifierTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationsRoles: t.procedure.output(type(RoleSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
