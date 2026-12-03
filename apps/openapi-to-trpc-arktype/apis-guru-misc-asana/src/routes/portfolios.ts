import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddCustomFieldSettingRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  PortfolioAddItemRequestSchema,
  PortfolioCompactSchema,
  PortfolioMembershipCompactSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioResponseSchema,
  ProjectCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveMembersRequestSchema,
} from '../components'

const t = initTRPC.create()

export const portfoliosRouter = t.router({
  getPortfolios: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        workspace: 'string',
        owner: 'string',
      }),
    )
    .output(type({ 'data?': type(PortfolioCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfolios: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': PortfolioRequestSchema,
      }),
    )
    .output(type({ 'data?': PortfolioResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGid: t.procedure
    .input(type({ portfolio_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': PortfolioResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPortfoliosPortfolioGid: t.procedure
    .input(
      type({
        portfolio_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': PortfolioRequestSchema,
      }),
    )
    .output(type({ 'data?': PortfolioResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePortfoliosPortfolioGid: t.procedure
    .input(type({ portfolio_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidAddCustomFieldSetting: t.procedure
    .input(
      type({
        portfolio_gid: 'string',
        'opt_pretty?': 'boolean',
        'data?': AddCustomFieldSettingRequestSchema,
      }),
    )
    .output(type({ 'data?': CustomFieldSettingResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidAddItem: t.procedure
    .input(
      type({
        portfolio_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': PortfolioAddItemRequestSchema,
      }),
    )
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidAddMembers: t.procedure
    .input(
      type({
        portfolio_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': AddMembersRequestSchema,
      }),
    )
    .output(type({ 'data?': PortfolioResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGidCustomFieldSettings: t.procedure
    .input(
      type({
        portfolio_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(CustomFieldSettingResponseSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGidItems: t.procedure
    .input(
      type({
        portfolio_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(ProjectCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfoliosPortfolioGidPortfolioMemberships: t.procedure
    .input(
      type({
        portfolio_gid: 'string',
        'user?': 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(PortfolioMembershipCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidRemoveCustomFieldSetting: t.procedure
    .input(
      type({
        portfolio_gid: 'string',
        'opt_pretty?': 'boolean',
        'data?': RemoveCustomFieldSettingRequestSchema,
      }),
    )
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidRemoveItem: t.procedure
    .input(
      type({
        portfolio_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': PortfolioRemoveItemRequestSchema,
      }),
    )
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortfoliosPortfolioGidRemoveMembers: t.procedure
    .input(
      type({
        portfolio_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': RemoveMembersRequestSchema,
      }),
    )
    .output(type({ 'data?': PortfolioResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
