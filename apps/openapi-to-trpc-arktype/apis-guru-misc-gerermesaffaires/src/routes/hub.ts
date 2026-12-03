import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hubRouter = t.router({
  getHubBusinessGroupsIdMenus: t.procedure
    .input(type({ Id: 'string' }))
    .output(
      type({
        'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
        'SpaceId?': 'string',
        'SpaceName?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubDocuments: t.procedure
    .input(
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'AddContractAllowed?': 'boolean',
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubMenus: t.procedure
    .output(
      type({
        'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
        'SpaceId?': 'string',
        'SpaceName?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubMenusAll: t.procedure
    .output(
      type({
        'BusinessGroup?': type({ 'Id?': 'string', 'Name?': 'string' }),
        'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
        'SpaceId?': 'string',
        'SpaceName?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubPayslips: t.procedure
    .input(
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'AddContractAllowed?': 'boolean',
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubSpacesSpaceIdDocuments: t.procedure
    .input(
      type({
        spaceId: 'string',
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHubSpacesSpaceIdMenus: t.procedure
    .input(type({ spaceId: 'string' }))
    .output(
      type({
        'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
        'Workbooks?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHubSpacesSpaceIdPayslips: t.procedure
    .input(
      type({
        spaceId: 'string',
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
