import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphDirectoryRoleTemplateCollectionResponseSchema,
  MicrosoftGraphDirectoryRoleTemplateSchema,
  MicrosoftGraphExtensionPropertySchema,
} from '../components'

const t = initTRPC.create()

export const directoryRoleTemplatesRouter = t.router({
  getDirectoryRoleTemplates: t.procedure
    .input(
      type({
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime' | 'description' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryRoleTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplates: t.procedure
    .input(MicrosoftGraphDirectoryRoleTemplateSchema)
    .output(MicrosoftGraphDirectoryRoleTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRoleTemplatesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(type({ 'isSyncedFromOnPremises?': 'boolean | null' }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphExtensionPropertySchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesMicrosoftGraphGetByIds: t.procedure
    .input(type({ 'ids?': 'string[]', 'types?': type('string | null').array() }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphDirectoryObjectSchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesMicrosoftGraphValidateProperties: t.procedure
    .input(
      type({
        'displayName?': 'string | null',
        'entityType?': 'string | null',
        'mailNickname?': 'string | null',
        'onBehalfOfUserId?': type(
          type('string.uuid').and(
            /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
          ),
        ).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectoryRoleTemplatesDirectoryRoleTemplateId: t.procedure
    .input(
      type({
        'directoryRoleTemplate-id': 'string',
        '$select?': type("'id' | 'deletedDateTime' | 'description' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryRoleTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDirectoryRoleTemplatesDirectoryRoleTemplateId: t.procedure
    .input(type({ 'directoryRoleTemplate-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDirectoryRoleTemplatesDirectoryRoleTemplateId: t.procedure
    .input(
      type({
        'directoryRoleTemplate-id': 'string',
        body: MicrosoftGraphDirectoryRoleTemplateSchema,
      }),
    )
    .output(MicrosoftGraphDirectoryRoleTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(type({ 'directoryRoleTemplate-id': 'string', 'groupIds?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(type({ 'directoryRoleTemplate-id': 'string', 'ids?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(type({ 'directoryRoleTemplate-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(type({ 'directoryRoleTemplate-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectoryRoleTemplatesDirectoryRoleTemplateIdMicrosoftGraphRestore: t.procedure
    .input(type({ 'directoryRoleTemplate-id': 'string' }))
    .output(type(MicrosoftGraphDirectoryObjectSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
