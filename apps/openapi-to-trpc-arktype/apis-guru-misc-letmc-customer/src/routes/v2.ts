import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BranchModelResultsSchema,
  BranchModelSchema,
  LandlordAccountingModelSchema,
  LandlordCrmEntrySchema,
  LandlordMaintenanceModelSchema,
  LandlordPhotoModelResultsSchema,
  LandlordProfitLossModelSchema,
  LandlordRentArrearsModelSchema,
  LandlordSettingsModelSchema,
  LandlordSummaryModelSchema,
  LandlordTenancyModelSchema,
  ObjectSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2CustomerShortNameBranchBranches: t.procedure
    .input(
      type({
        shortName: 'string',
        offset: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(BranchModelResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameBranchBranchesBranchID: t.procedure
    .input(type({ shortName: 'string', branchID: 'string' }))
    .output(BranchModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordAccounting: t.procedure
    .input(type({ shortName: 'string', token: 'string' }))
    .output(LandlordAccountingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordDocument: t.procedure
    .input(type({ shortName: 'string', token: 'string', ID: 'string' }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordInventory: t.procedure
    .input(type({ shortName: 'string', token: 'string', tenancyID: 'string' }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordInvoice: t.procedure
    .input(type({ shortName: 'string', token: 'string', invoiceID: 'string' }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordLandlordcrmentries: t.procedure
    .input(type({ shortName: 'string', token: 'string' }))
    .output(type(LandlordCrmEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordMaintenance: t.procedure
    .input(type({ shortName: 'string', token: 'string' }))
    .output(LandlordMaintenanceModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordProfitloss: t.procedure
    .input(type({ shortName: 'string', token: 'string' }))
    .output(LandlordProfitLossModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordRentarrears: t.procedure
    .input(type({ shortName: 'string', token: 'string' }))
    .output(LandlordRentArrearsModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSas: t.procedure
    .input(
      type({
        shortName: 'string',
        token: 'string',
        yearEnd: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSettings: t.procedure
    .input(type({ shortName: 'string', token: 'string' }))
    .output(LandlordSettingsModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSummary: t.procedure
    .input(type({ shortName: 'string', token: 'string' }))
    .output(LandlordSummaryModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordTenancy: t.procedure
    .input(type({ shortName: 'string', token: 'string', tenancyID: 'string' }))
    .output(LandlordTenancyModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameLandlordTenancyMaintenancePreference: t.procedure
    .input(
      type({
        shortName: 'string',
        token: 'string',
        tenancyID: 'string',
        name: 'string',
        notes: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordTenancyagreement: t.procedure
    .input(type({ shortName: 'string', token: 'string', tenancyID: 'string' }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNamePhotoDownload: t.procedure
    .input(
      type({
        shortName: 'string',
        token: 'string',
        photoID: 'string',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNamePropertyPropertyIDPhotos: t.procedure
    .input(
      type({
        shortName: 'string',
        token: 'string',
        propertyID: 'string',
        offset: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        count: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(LandlordPhotoModelResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameSession: t.procedure
    .input(type({ shortName: 'string', token: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSession: t.procedure
    .input(type({ shortName: 'string', username: 'string', password: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomerShortNameSession: t.procedure
    .input(type({ shortName: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSessionCreatelandlordlogin: t.procedure
    .input(
      type({
        shortName: 'string',
        email: 'string',
        title: 'string',
        forename: 'string',
        surname: 'string',
        propertyAddress: 'string',
        contactDetails: 'string',
        'branchID?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomerShortNameSessionPassword: t.procedure
    .input(
      type({ shortName: 'string', token: 'string', oldPassword: 'string', newPassword: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSessionResetpassword: t.procedure
    .input(type({ shortName: 'string', email: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
