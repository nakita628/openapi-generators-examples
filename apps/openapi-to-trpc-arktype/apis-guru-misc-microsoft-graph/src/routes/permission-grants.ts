import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphResourceSpecificPermissionGrantCollectionResponseSchema,
  MicrosoftGraphResourceSpecificPermissionGrantSchema,
} from '../components'

const t = initTRPC.create()

export const permissionGrantsRouter = t.router({
  getPermissionGrants: t.procedure
    .input(
      type({
        '$search?': 'string',
        '$filter?': 'string',
        '$orderby?': type(
          "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'clientAppId' | 'clientAppId desc' | 'clientId' | 'clientId desc' | 'permission' | 'permission desc' | 'permissionType' | 'permissionType desc' | 'resourceAppId' | 'resourceAppId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'deletedDateTime' | 'clientAppId' | 'clientId' | 'permission' | 'permissionType' | 'resourceAppId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphResourceSpecificPermissionGrantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrants: t.procedure
    .input(MicrosoftGraphResourceSpecificPermissionGrantSchema)
    .output(MicrosoftGraphResourceSpecificPermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(type({ 'isSyncedFromOnPremises?': 'boolean | null' }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphExtensionPropertySchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsMicrosoftGraphGetByIds: t.procedure
    .input(type({ 'ids?': 'string[]', 'types?': type('string | null').array() }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphDirectoryObjectSchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsMicrosoftGraphValidateProperties: t.procedure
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
  getPermissionGrantsResourceSpecificPermissionGrantId: t.procedure
    .input(
      type({
        'resourceSpecificPermissionGrant-id': 'string',
        '$select?': type(
          "'id' | 'deletedDateTime' | 'clientAppId' | 'clientId' | 'permission' | 'permissionType' | 'resourceAppId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphResourceSpecificPermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionGrantsResourceSpecificPermissionGrantId: t.procedure
    .input(type({ 'resourceSpecificPermissionGrant-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPermissionGrantsResourceSpecificPermissionGrantId: t.procedure
    .input(
      type({
        'resourceSpecificPermissionGrant-id': 'string',
        body: MicrosoftGraphResourceSpecificPermissionGrantSchema,
      }),
    )
    .output(MicrosoftGraphResourceSpecificPermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(type({ 'resourceSpecificPermissionGrant-id': 'string', 'groupIds?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(type({ 'resourceSpecificPermissionGrant-id': 'string', 'ids?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(
      type({
        'resourceSpecificPermissionGrant-id': 'string',
        'securityEnabledOnly?': 'boolean | null',
      }),
    )
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(
      type({
        'resourceSpecificPermissionGrant-id': 'string',
        'securityEnabledOnly?': 'boolean | null',
      }),
    )
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphRestore: t.procedure
    .input(type({ 'resourceSpecificPermissionGrant-id': 'string' }))
    .output(type(MicrosoftGraphDirectoryObjectSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
