import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAppRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphAppRoleAssignmentSchema,
  MicrosoftGraphApplicationCollectionResponseSchema,
  MicrosoftGraphApplicationSchema,
  MicrosoftGraphDeviceCollectionResponseSchema,
  MicrosoftGraphDeviceSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEndpointCollectionResponseSchema,
  MicrosoftGraphEndpointSchema,
  MicrosoftGraphExtensionCollectionResponseSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphExtensionSchema,
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphOrgContactCollectionResponseSchema,
  MicrosoftGraphOrgContactSchema,
  MicrosoftGraphServicePrincipalCollectionResponseSchema,
  MicrosoftGraphServicePrincipalSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'accountEnabled',
            'accountEnabled desc',
            'alternativeSecurityIds',
            'alternativeSecurityIds desc',
            'approximateLastSignInDateTime',
            'approximateLastSignInDateTime desc',
            'complianceExpirationDateTime',
            'complianceExpirationDateTime desc',
            'deviceId',
            'deviceId desc',
            'deviceMetadata',
            'deviceMetadata desc',
            'deviceVersion',
            'deviceVersion desc',
            'displayName',
            'displayName desc',
            'isCompliant',
            'isCompliant desc',
            'isManaged',
            'isManaged desc',
            'mdmAppId',
            'mdmAppId desc',
            'onPremisesLastSyncDateTime',
            'onPremisesLastSyncDateTime desc',
            'onPremisesSyncEnabled',
            'onPremisesSyncEnabled desc',
            'operatingSystem',
            'operatingSystem desc',
            'operatingSystemVersion',
            'operatingSystemVersion desc',
            'physicalIds',
            'physicalIds desc',
            'profileType',
            'profileType desc',
            'systemLabels',
            'systemLabels desc',
            'trustType',
            'trustType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'alternativeSecurityIds',
            'approximateLastSignInDateTime',
            'complianceExpirationDateTime',
            'deviceId',
            'deviceMetadata',
            'deviceVersion',
            'displayName',
            'isCompliant',
            'isManaged',
            'mdmAppId',
            'onPremisesLastSyncDateTime',
            'onPremisesSyncEnabled',
            'operatingSystem',
            'operatingSystemVersion',
            'physicalIds',
            'profileType',
            'systemLabels',
            'trustType',
            'memberOf',
            'registeredOwners',
            'registeredUsers',
            'transitiveMemberOf',
            'extensions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'memberOf' | 'registeredOwners' | 'registeredUsers' | 'transitiveMemberOf' | 'extensions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevices: t.procedure
    .input(MicrosoftGraphDeviceSchema)
    .output(MicrosoftGraphDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesMicrosoftGraphDelta: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'alternativeSecurityIds',
            'approximateLastSignInDateTime',
            'complianceExpirationDateTime',
            'deviceId',
            'deviceMetadata',
            'deviceVersion',
            'displayName',
            'isCompliant',
            'isManaged',
            'mdmAppId',
            'onPremisesLastSyncDateTime',
            'onPremisesSyncEnabled',
            'operatingSystem',
            'operatingSystemVersion',
            'physicalIds',
            'profileType',
            'systemLabels',
            'trustType',
            'memberOf',
            'registeredOwners',
            'registeredUsers',
            'transitiveMemberOf',
            'extensions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'deletedDateTime',
            'deletedDateTime desc',
            'accountEnabled',
            'accountEnabled desc',
            'alternativeSecurityIds',
            'alternativeSecurityIds desc',
            'approximateLastSignInDateTime',
            'approximateLastSignInDateTime desc',
            'complianceExpirationDateTime',
            'complianceExpirationDateTime desc',
            'deviceId',
            'deviceId desc',
            'deviceMetadata',
            'deviceMetadata desc',
            'deviceVersion',
            'deviceVersion desc',
            'displayName',
            'displayName desc',
            'isCompliant',
            'isCompliant desc',
            'isManaged',
            'isManaged desc',
            'mdmAppId',
            'mdmAppId desc',
            'onPremisesLastSyncDateTime',
            'onPremisesLastSyncDateTime desc',
            'onPremisesSyncEnabled',
            'onPremisesSyncEnabled desc',
            'operatingSystem',
            'operatingSystem desc',
            'operatingSystemVersion',
            'operatingSystemVersion desc',
            'physicalIds',
            'physicalIds desc',
            'profileType',
            'profileType desc',
            'systemLabels',
            'systemLabels desc',
            'trustType',
            'trustType desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(type(MicrosoftGraphDeviceSchema).or(type(type({})).or('null'))).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(type({ 'isSyncedFromOnPremises?': 'boolean | null' }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphExtensionPropertySchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesMicrosoftGraphGetByIds: t.procedure
    .input(type({ 'ids?': 'string[]', 'types?': type('string | null').array() }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphDirectoryObjectSchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesMicrosoftGraphValidateProperties: t.procedure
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
  getDevicesDeviceId: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'alternativeSecurityIds',
            'approximateLastSignInDateTime',
            'complianceExpirationDateTime',
            'deviceId',
            'deviceMetadata',
            'deviceVersion',
            'displayName',
            'isCompliant',
            'isManaged',
            'mdmAppId',
            'onPremisesLastSyncDateTime',
            'onPremisesSyncEnabled',
            'operatingSystem',
            'operatingSystemVersion',
            'physicalIds',
            'profileType',
            'systemLabels',
            'trustType',
            'memberOf',
            'registeredOwners',
            'registeredUsers',
            'transitiveMemberOf',
            'extensions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'memberOf' | 'registeredOwners' | 'registeredUsers' | 'transitiveMemberOf' | 'extensions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesDeviceId: t.procedure.input(type({ 'device-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDevicesDeviceId: t.procedure
    .input(type({ 'device-id': 'string', body: MicrosoftGraphDeviceSchema }))
    .output(MicrosoftGraphDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdExtensions: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExtensionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdExtensions: t.procedure
    .input(type({ 'device-id': 'string', body: MicrosoftGraphExtensionSchema }))
    .output(MicrosoftGraphExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdExtensionsCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdExtensionsExtensionId: t.procedure
    .input(
      type({
        'device-id': 'string',
        'extension-id': 'string',
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesDeviceIdExtensionsExtensionId: t.procedure
    .input(type({ 'device-id': 'string', 'extension-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDevicesDeviceIdExtensionsExtensionId: t.procedure
    .input(
      type({
        'device-id': 'string',
        'extension-id': 'string',
        body: MicrosoftGraphExtensionSchema,
      }),
    )
    .output(MicrosoftGraphExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOf: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphUser: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfMicrosoftGraphUserCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectId: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphApplication: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOrgContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(type({ 'device-id': 'string', 'groupIds?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(type({ 'device-id': 'string', 'ids?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(type({ 'device-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(type({ 'device-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdMicrosoftGraphRestore: t.procedure
    .input(type({ 'device-id': 'string' }))
    .output(type(MicrosoftGraphDirectoryObjectSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwners: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersRef: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesDeviceIdRegisteredOwnersRef: t.procedure
    .input(type({ 'device-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphEndpoint: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphEndpointCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphUser: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersMicrosoftGraphUserCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesDeviceIdRegisteredOwnersDirectoryObjectIdRef: t.procedure
    .input(type({ 'device-id': 'string', 'directoryObject-id': 'string', '@id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsers: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphAppRoleAssignmentCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphEndpoint: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEndpointCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphEndpointCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphServicePrincipalCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphUser: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersMicrosoftGraphUserCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectId: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphAppRoleAssignment: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAppRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphEndpoint: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOf: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphApplication: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphApplicationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphApplicationCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphDevice: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphDeviceCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphGroup: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphGroupCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphGroupCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphOrgContact: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOrgContactCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphOrgContactCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphUser: t.procedure
    .input(
      type({
        'device-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphUserCount: t.procedure
    .input(type({ 'device-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectId: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOrgContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser: t.procedure
    .input(
      type({
        'device-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
