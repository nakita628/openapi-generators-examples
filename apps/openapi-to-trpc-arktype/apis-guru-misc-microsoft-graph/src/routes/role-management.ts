import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAppScopeSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphRbacApplicationSchema,
  MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleManagementSchema,
  MicrosoftGraphUnifiedRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
  MicrosoftGraphUnifiedRoleAssignmentSchema,
  MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleDefinitionSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
} from '../components'

const t = initTRPC.create()

export const roleManagementRouter = t.router({
  getRoleManagement: t.procedure
    .input(
      type({
        '$select?': type("'directory' | 'entitlementManagement'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'directory' | 'entitlementManagement'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRoleManagementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagement: t.procedure
    .input(MicrosoftGraphRoleManagementSchema)
    .output(MicrosoftGraphRoleManagementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectory: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'roleAssignments' | 'roleDefinitions' | 'roleAssignmentScheduleInstances' | 'roleAssignmentScheduleRequests' | 'roleAssignmentSchedules' | 'roleEligibilityScheduleInstances' | 'roleEligibilityScheduleRequests' | 'roleEligibilitySchedules'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'roleAssignments' | 'roleDefinitions' | 'roleAssignmentScheduleInstances' | 'roleAssignmentScheduleRequests' | 'roleAssignmentSchedules' | 'roleEligibilityScheduleInstances' | 'roleEligibilityScheduleRequests' | 'roleEligibilitySchedules'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRbacApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectory: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoleManagementDirectory: t.procedure
    .input(MicrosoftGraphRbacApplicationSchema)
    .output(MicrosoftGraphRbacApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstances: t.procedure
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
            'appScopeId',
            'appScopeId desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'assignmentType',
            'assignmentType desc',
            'endDateTime',
            'endDateTime desc',
            'memberType',
            'memberType desc',
            'roleAssignmentOriginId',
            'roleAssignmentOriginId desc',
            'roleAssignmentScheduleId',
            'roleAssignmentScheduleId desc',
            'startDateTime',
            'startDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'assignmentType' | 'endDateTime' | 'memberType' | 'roleAssignmentOriginId' | 'roleAssignmentScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignmentScheduleInstances: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'assignmentType' | 'endDateTime' | 'memberType' | 'roleAssignmentOriginId' | 'roleAssignmentScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'assignmentType',
              'assignmentType desc',
              'endDateTime',
              'endDateTime desc',
              'memberType',
              'memberType desc',
              'roleAssignmentOriginId',
              'roleAssignmentOriginId desc',
              'roleAssignmentScheduleId',
              'roleAssignmentScheduleId desc',
              'startDateTime',
              'startDateTime desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleInstance-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'assignmentType' | 'endDateTime' | 'memberType' | 'roleAssignmentOriginId' | 'roleAssignmentScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(type({ 'unifiedRoleAssignmentScheduleInstance-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleInstance-id': 'string',
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceIdActivatedUsing:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleInstance-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'endDateTime' | 'memberType' | 'roleEligibilityScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequests: t.procedure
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
            'approvalId',
            'approvalId desc',
            'completedDateTime',
            'completedDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'customData',
            'customData desc',
            'status',
            'status desc',
            'action',
            'action desc',
            'appScopeId',
            'appScopeId desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'isValidationOnly',
            'isValidationOnly desc',
            'justification',
            'justification desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'scheduleInfo',
            'scheduleInfo desc',
            'targetScheduleId',
            'targetScheduleId desc',
            'ticketInfo',
            'ticketInfo desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'approvalId',
            'completedDateTime',
            'createdBy',
            'createdDateTime',
            'customData',
            'status',
            'action',
            'appScopeId',
            'directoryScopeId',
            'isValidationOnly',
            'justification',
            'principalId',
            'roleDefinitionId',
            'scheduleInfo',
            'targetScheduleId',
            'ticketInfo',
            'activatedUsing',
            'appScope',
            'directoryScope',
            'principal',
            'roleDefinition',
            'targetSchedule',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'activatedUsing' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'targetSchedule'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignmentScheduleRequests: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            type.enumerated(
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'activatedUsing',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'approvalId',
              'approvalId desc',
              'completedDateTime',
              'completedDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'customData',
              'customData desc',
              'status',
              'status desc',
              'action',
              'action desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'isValidationOnly',
              'isValidationOnly desc',
              'justification',
              'justification desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'scheduleInfo',
              'scheduleInfo desc',
              'targetScheduleId',
              'targetScheduleId desc',
              'ticketInfo',
              'ticketInfo desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'activatedUsing',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'activatedUsing' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'targetSchedule'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(type({ 'unifiedRoleAssignmentScheduleRequest-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdActivatedUsing:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdAppScope:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          '$select?': type("'id' | 'displayName' | 'type'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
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
  postRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(type({ 'unifiedRoleAssignmentScheduleRequest-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdPrincipal:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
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
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'inheritsPermissionsFrom'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'assignmentType',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentSchedules: t.procedure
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
            'appScopeId',
            'appScopeId desc',
            'createdDateTime',
            'createdDateTime desc',
            'createdUsing',
            'createdUsing desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'modifiedDateTime',
            'modifiedDateTime desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'status',
            'status desc',
            'assignmentType',
            'assignmentType desc',
            'memberType',
            'memberType desc',
            'scheduleInfo',
            'scheduleInfo desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'appScopeId',
            'createdDateTime',
            'createdUsing',
            'directoryScopeId',
            'modifiedDateTime',
            'principalId',
            'roleDefinitionId',
            'status',
            'assignmentType',
            'memberType',
            'scheduleInfo',
            'appScope',
            'directoryScope',
            'principal',
            'roleDefinition',
            'activatedUsing',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignmentSchedules: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentSchedulesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentSchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            type.enumerated(
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'assignmentType',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'appScopeId',
              'appScopeId desc',
              'createdDateTime',
              'createdDateTime desc',
              'createdUsing',
              'createdUsing desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'status',
              'status desc',
              'assignmentType',
              'assignmentType desc',
              'memberType',
              'memberType desc',
              'scheduleInfo',
              'scheduleInfo desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(
      type({
        'unifiedRoleAssignmentSchedule-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'appScopeId',
            'createdDateTime',
            'createdUsing',
            'directoryScopeId',
            'modifiedDateTime',
            'principalId',
            'roleDefinitionId',
            'status',
            'assignmentType',
            'memberType',
            'scheduleInfo',
            'appScope',
            'directoryScope',
            'principal',
            'roleDefinition',
            'activatedUsing',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(type({ 'unifiedRoleAssignmentSchedule-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(
      type({
        'unifiedRoleAssignmentSchedule-id': 'string',
        body: MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleIdActivatedUsing:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentSchedule-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignments: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'appScopeId' | 'appScopeId desc' | 'condition' | 'condition desc' | 'directoryScopeId' | 'directoryScopeId desc' | 'principalId' | 'principalId desc' | 'roleDefinitionId' | 'roleDefinitionId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appScopeId' | 'condition' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignments: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      type({
        'unifiedRoleAssignment-id': 'string',
        '$select?': type(
          "'id' | 'appScopeId' | 'condition' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(type({ 'unifiedRoleAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      type({
        'unifiedRoleAssignment-id': 'string',
        body: MicrosoftGraphUnifiedRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(
      type({
        'unifiedRoleAssignment-id': 'string',
        '$select?': type("'id' | 'displayName' | 'type'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAppScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(type({ 'unifiedRoleAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(type({ 'unifiedRoleAssignment-id': 'string', body: MicrosoftGraphAppScopeSchema }))
    .output(MicrosoftGraphAppScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdDirectoryScope: t.procedure
    .input(
      type({
        'unifiedRoleAssignment-id': 'string',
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
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdPrincipal: t.procedure
    .input(
      type({
        'unifiedRoleAssignment-id': 'string',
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
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdRoleDefinition: t.procedure
    .input(
      type({
        'unifiedRoleAssignment-id': 'string',
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'inheritsPermissionsFrom'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitions: t.procedure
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
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'isBuiltIn',
            'isBuiltIn desc',
            'isEnabled',
            'isEnabled desc',
            'resourceScopes',
            'resourceScopes desc',
            'rolePermissions',
            'rolePermissions desc',
            'templateId',
            'templateId desc',
            'version',
            'version desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'inheritsPermissionsFrom'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleDefinitions: t.procedure
    .input(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      type({
        'unifiedRoleDefinition-id': 'string',
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'inheritsPermissionsFrom'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(type({ 'unifiedRoleDefinition-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      type({
        'unifiedRoleDefinition-id': 'string',
        body: MicrosoftGraphUnifiedRoleDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        type({
          'unifiedRoleDefinition-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'isBuiltIn',
              'isBuiltIn desc',
              'isEnabled',
              'isEnabled desc',
              'resourceScopes',
              'resourceScopes desc',
              'rolePermissions',
              'rolePermissions desc',
              'templateId',
              'templateId desc',
              'version',
              'version desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'inheritsPermissionsFrom'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        type({
          'unifiedRoleDefinition-id': 'string',
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromCount:
    t.procedure
      .input(
        type({ 'unifiedRoleDefinition-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        type({
          'unifiedRoleDefinition-id': 'string',
          'unifiedRoleDefinition-id1': 'string',
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'inheritsPermissionsFrom'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(type({ 'unifiedRoleDefinition-id': 'string', 'unifiedRoleDefinition-id1': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        type({
          'unifiedRoleDefinition-id': 'string',
          'unifiedRoleDefinition-id1': 'string',
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstances: t.procedure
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
            'appScopeId',
            'appScopeId desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'endDateTime',
            'endDateTime desc',
            'memberType',
            'memberType desc',
            'roleEligibilityScheduleId',
            'roleEligibilityScheduleId desc',
            'startDateTime',
            'startDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'endDateTime' | 'memberType' | 'roleEligibilityScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleEligibilityScheduleInstances: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'endDateTime' | 'memberType' | 'roleEligibilityScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'endDateTime',
              'endDateTime desc',
              'memberType',
              'memberType desc',
              'roleEligibilityScheduleId',
              'roleEligibilityScheduleId desc',
              'startDateTime',
              'startDateTime desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleInstance-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'endDateTime' | 'memberType' | 'roleEligibilityScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(type({ 'unifiedRoleEligibilityScheduleInstance-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleInstance-id': 'string',
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequests: t.procedure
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
            'approvalId',
            'approvalId desc',
            'completedDateTime',
            'completedDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'customData',
            'customData desc',
            'status',
            'status desc',
            'action',
            'action desc',
            'appScopeId',
            'appScopeId desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'isValidationOnly',
            'isValidationOnly desc',
            'justification',
            'justification desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'scheduleInfo',
            'scheduleInfo desc',
            'targetScheduleId',
            'targetScheduleId desc',
            'ticketInfo',
            'ticketInfo desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'approvalId',
            'completedDateTime',
            'createdBy',
            'createdDateTime',
            'customData',
            'status',
            'action',
            'appScopeId',
            'directoryScopeId',
            'isValidationOnly',
            'justification',
            'principalId',
            'roleDefinitionId',
            'scheduleInfo',
            'targetScheduleId',
            'ticketInfo',
            'appScope',
            'directoryScope',
            'principal',
            'roleDefinition',
            'targetSchedule',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'targetSchedule'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleEligibilityScheduleRequests: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            type.enumerated(
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'approvalId',
              'approvalId desc',
              'completedDateTime',
              'completedDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'customData',
              'customData desc',
              'status',
              'status desc',
              'action',
              'action desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'isValidationOnly',
              'isValidationOnly desc',
              'justification',
              'justification desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'scheduleInfo',
              'scheduleInfo desc',
              'targetScheduleId',
              'targetScheduleId desc',
              'ticketInfo',
              'ticketInfo desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'targetSchedule'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(type({ 'unifiedRoleEligibilityScheduleRequest-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdAppScope:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
          '$select?': type("'id' | 'displayName' | 'type'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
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
  postRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(type({ 'unifiedRoleEligibilityScheduleRequest-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdPrincipal:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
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
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'inheritsPermissionsFrom'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilitySchedules: t.procedure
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
            'appScopeId',
            'appScopeId desc',
            'createdDateTime',
            'createdDateTime desc',
            'createdUsing',
            'createdUsing desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'modifiedDateTime',
            'modifiedDateTime desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'status',
            'status desc',
            'memberType',
            'memberType desc',
            'scheduleInfo',
            'scheduleInfo desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleEligibilitySchedules: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilitySchedulesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilitySchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'appScopeId',
              'appScopeId desc',
              'createdDateTime',
              'createdDateTime desc',
              'createdUsing',
              'createdUsing desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'status',
              'status desc',
              'memberType',
              'memberType desc',
              'scheduleInfo',
              'scheduleInfo desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(
      type({
        'unifiedRoleEligibilitySchedule-id': 'string',
        '$select?': type(
          "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(type({ 'unifiedRoleEligibilitySchedule-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(
      type({
        'unifiedRoleEligibilitySchedule-id': 'string',
        body: MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagement: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'roleAssignments' | 'roleDefinitions' | 'roleAssignmentScheduleInstances' | 'roleAssignmentScheduleRequests' | 'roleAssignmentSchedules' | 'roleEligibilityScheduleInstances' | 'roleEligibilityScheduleRequests' | 'roleEligibilitySchedules'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'roleAssignments' | 'roleDefinitions' | 'roleAssignmentScheduleInstances' | 'roleAssignmentScheduleRequests' | 'roleAssignmentSchedules' | 'roleEligibilityScheduleInstances' | 'roleEligibilityScheduleRequests' | 'roleEligibilitySchedules'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphRbacApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagement: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoleManagementEntitlementManagement: t.procedure
    .input(MicrosoftGraphRbacApplicationSchema)
    .output(MicrosoftGraphRbacApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstances: t.procedure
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
            'appScopeId',
            'appScopeId desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'assignmentType',
            'assignmentType desc',
            'endDateTime',
            'endDateTime desc',
            'memberType',
            'memberType desc',
            'roleAssignmentOriginId',
            'roleAssignmentOriginId desc',
            'roleAssignmentScheduleId',
            'roleAssignmentScheduleId desc',
            'startDateTime',
            'startDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'assignmentType' | 'endDateTime' | 'memberType' | 'roleAssignmentOriginId' | 'roleAssignmentScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignmentScheduleInstances: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'assignmentType' | 'endDateTime' | 'memberType' | 'roleAssignmentOriginId' | 'roleAssignmentScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'assignmentType',
              'assignmentType desc',
              'endDateTime',
              'endDateTime desc',
              'memberType',
              'memberType desc',
              'roleAssignmentOriginId',
              'roleAssignmentOriginId desc',
              'roleAssignmentScheduleId',
              'roleAssignmentScheduleId desc',
              'startDateTime',
              'startDateTime desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleInstance-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'assignmentType' | 'endDateTime' | 'memberType' | 'roleAssignmentOriginId' | 'roleAssignmentScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(type({ 'unifiedRoleAssignmentScheduleInstance-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleInstance-id': 'string',
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceIdActivatedUsing:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleInstance-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'endDateTime' | 'memberType' | 'roleEligibilityScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequests: t.procedure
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
            'approvalId',
            'approvalId desc',
            'completedDateTime',
            'completedDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'customData',
            'customData desc',
            'status',
            'status desc',
            'action',
            'action desc',
            'appScopeId',
            'appScopeId desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'isValidationOnly',
            'isValidationOnly desc',
            'justification',
            'justification desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'scheduleInfo',
            'scheduleInfo desc',
            'targetScheduleId',
            'targetScheduleId desc',
            'ticketInfo',
            'ticketInfo desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'approvalId',
            'completedDateTime',
            'createdBy',
            'createdDateTime',
            'customData',
            'status',
            'action',
            'appScopeId',
            'directoryScopeId',
            'isValidationOnly',
            'justification',
            'principalId',
            'roleDefinitionId',
            'scheduleInfo',
            'targetScheduleId',
            'ticketInfo',
            'activatedUsing',
            'appScope',
            'directoryScope',
            'principal',
            'roleDefinition',
            'targetSchedule',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'activatedUsing' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'targetSchedule'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignmentScheduleRequests: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            type.enumerated(
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'activatedUsing',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'approvalId',
              'approvalId desc',
              'completedDateTime',
              'completedDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'customData',
              'customData desc',
              'status',
              'status desc',
              'action',
              'action desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'isValidationOnly',
              'isValidationOnly desc',
              'justification',
              'justification desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'scheduleInfo',
              'scheduleInfo desc',
              'targetScheduleId',
              'targetScheduleId desc',
              'ticketInfo',
              'ticketInfo desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'activatedUsing',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'activatedUsing' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'targetSchedule'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(type({ 'unifiedRoleAssignmentScheduleRequest-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdActivatedUsing:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdAppScope:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          '$select?': type("'id' | 'displayName' | 'type'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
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
  postRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(type({ 'unifiedRoleAssignmentScheduleRequest-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdPrincipal:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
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
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'inheritsPermissionsFrom'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentScheduleRequest-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'assignmentType',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedules: t.procedure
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
            'appScopeId',
            'appScopeId desc',
            'createdDateTime',
            'createdDateTime desc',
            'createdUsing',
            'createdUsing desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'modifiedDateTime',
            'modifiedDateTime desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'status',
            'status desc',
            'assignmentType',
            'assignmentType desc',
            'memberType',
            'memberType desc',
            'scheduleInfo',
            'scheduleInfo desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'appScopeId',
            'createdDateTime',
            'createdUsing',
            'directoryScopeId',
            'modifiedDateTime',
            'principalId',
            'roleDefinitionId',
            'status',
            'assignmentType',
            'memberType',
            'scheduleInfo',
            'appScope',
            'directoryScope',
            'principal',
            'roleDefinition',
            'activatedUsing',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignmentSchedules: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            type.enumerated(
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'assignmentType',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'appScopeId',
              'appScopeId desc',
              'createdDateTime',
              'createdDateTime desc',
              'createdUsing',
              'createdUsing desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'status',
              'status desc',
              'assignmentType',
              'assignmentType desc',
              'memberType',
              'memberType desc',
              'scheduleInfo',
              'scheduleInfo desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentSchedule-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'assignmentType',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'activatedUsing'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure.input(type({ 'unifiedRoleAssignmentSchedule-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentSchedule-id': 'string',
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleIdActivatedUsing:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignmentSchedule-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignments: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'appScopeId' | 'appScopeId desc' | 'condition' | 'condition desc' | 'directoryScopeId' | 'directoryScopeId desc' | 'principalId' | 'principalId desc' | 'roleDefinitionId' | 'roleDefinitionId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appScopeId' | 'condition' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignments: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      type({
        'unifiedRoleAssignment-id': 'string',
        '$select?': type(
          "'id' | 'appScopeId' | 'condition' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(type({ 'unifiedRoleAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      type({
        'unifiedRoleAssignment-id': 'string',
        body: MicrosoftGraphUnifiedRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(
      type({
        'unifiedRoleAssignment-id': 'string',
        '$select?': type("'id' | 'displayName' | 'type'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAppScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope:
    t.procedure.input(type({ 'unifiedRoleAssignment-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope:
    t.procedure
      .input(type({ 'unifiedRoleAssignment-id': 'string', body: MicrosoftGraphAppScopeSchema }))
      .output(MicrosoftGraphAppScopeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdDirectoryScope:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignment-id': 'string',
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
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdPrincipal: t.procedure
    .input(
      type({
        'unifiedRoleAssignment-id': 'string',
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
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdRoleDefinition:
    t.procedure
      .input(
        type({
          'unifiedRoleAssignment-id': 'string',
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'inheritsPermissionsFrom'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitions: t.procedure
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
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'isBuiltIn',
            'isBuiltIn desc',
            'isEnabled',
            'isEnabled desc',
            'resourceScopes',
            'resourceScopes desc',
            'rolePermissions',
            'rolePermissions desc',
            'templateId',
            'templateId desc',
            'version',
            'version desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'inheritsPermissionsFrom'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleDefinitions: t.procedure
    .input(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleDefinitionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      type({
        'unifiedRoleDefinition-id': 'string',
        '$select?': type(
          "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'inheritsPermissionsFrom'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(type({ 'unifiedRoleDefinition-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      type({
        'unifiedRoleDefinition-id': 'string',
        body: MicrosoftGraphUnifiedRoleDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        type({
          'unifiedRoleDefinition-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'isBuiltIn',
              'isBuiltIn desc',
              'isEnabled',
              'isEnabled desc',
              'resourceScopes',
              'resourceScopes desc',
              'rolePermissions',
              'rolePermissions desc',
              'templateId',
              'templateId desc',
              'version',
              'version desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'inheritsPermissionsFrom'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        type({
          'unifiedRoleDefinition-id': 'string',
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromCount:
    t.procedure
      .input(
        type({ 'unifiedRoleDefinition-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        type({
          'unifiedRoleDefinition-id': 'string',
          'unifiedRoleDefinition-id1': 'string',
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'inheritsPermissionsFrom'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(type({ 'unifiedRoleDefinition-id': 'string', 'unifiedRoleDefinition-id1': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        type({
          'unifiedRoleDefinition-id': 'string',
          'unifiedRoleDefinition-id1': 'string',
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstances: t.procedure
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
            'appScopeId',
            'appScopeId desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'endDateTime',
            'endDateTime desc',
            'memberType',
            'memberType desc',
            'roleEligibilityScheduleId',
            'roleEligibilityScheduleId desc',
            'startDateTime',
            'startDateTime desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'endDateTime' | 'memberType' | 'roleEligibilityScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleEligibilityScheduleInstances: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'endDateTime' | 'memberType' | 'roleEligibilityScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'endDateTime',
              'endDateTime desc',
              'memberType',
              'memberType desc',
              'roleEligibilityScheduleId',
              'roleEligibilityScheduleId desc',
              'startDateTime',
              'startDateTime desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleInstance-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'directoryScopeId' | 'principalId' | 'roleDefinitionId' | 'endDateTime' | 'memberType' | 'roleEligibilityScheduleId' | 'startDateTime' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(type({ 'unifiedRoleEligibilityScheduleInstance-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleInstance-id': 'string',
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequests: t.procedure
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
            'approvalId',
            'approvalId desc',
            'completedDateTime',
            'completedDateTime desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'customData',
            'customData desc',
            'status',
            'status desc',
            'action',
            'action desc',
            'appScopeId',
            'appScopeId desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'isValidationOnly',
            'isValidationOnly desc',
            'justification',
            'justification desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'scheduleInfo',
            'scheduleInfo desc',
            'targetScheduleId',
            'targetScheduleId desc',
            'ticketInfo',
            'ticketInfo desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'approvalId',
            'completedDateTime',
            'createdBy',
            'createdDateTime',
            'customData',
            'status',
            'action',
            'appScopeId',
            'directoryScopeId',
            'isValidationOnly',
            'justification',
            'principalId',
            'roleDefinitionId',
            'scheduleInfo',
            'targetScheduleId',
            'ticketInfo',
            'appScope',
            'directoryScope',
            'principal',
            'roleDefinition',
            'targetSchedule',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'targetSchedule'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleEligibilityScheduleRequests: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            type.enumerated(
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'approvalId',
              'approvalId desc',
              'completedDateTime',
              'completedDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'customData',
              'customData desc',
              'status',
              'status desc',
              'action',
              'action desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'isValidationOnly',
              'isValidationOnly desc',
              'justification',
              'justification desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'scheduleInfo',
              'scheduleInfo desc',
              'targetScheduleId',
              'targetScheduleId desc',
              'ticketInfo',
              'ticketInfo desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
          '$select?': type(
            type.enumerated(
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition' | 'targetSchedule'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(type({ 'unifiedRoleEligibilityScheduleRequest-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdAppScope:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
          '$select?': type("'id' | 'displayName' | 'type'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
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
  postRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(type({ 'unifiedRoleEligibilityScheduleRequest-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdPrincipal:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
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
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
          '$select?': type(
            "'id' | 'description' | 'displayName' | 'isBuiltIn' | 'isEnabled' | 'resourceScopes' | 'rolePermissions' | 'templateId' | 'version' | 'inheritsPermissionsFrom'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'inheritsPermissionsFrom'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilityScheduleRequest-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedules: t.procedure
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
            'appScopeId',
            'appScopeId desc',
            'createdDateTime',
            'createdDateTime desc',
            'createdUsing',
            'createdUsing desc',
            'directoryScopeId',
            'directoryScopeId desc',
            'modifiedDateTime',
            'modifiedDateTime desc',
            'principalId',
            'principalId desc',
            'roleDefinitionId',
            'roleDefinitionId desc',
            'status',
            'status desc',
            'memberType',
            'memberType desc',
            'scheduleInfo',
            'scheduleInfo desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleEligibilitySchedules: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'appScopeId',
              'appScopeId desc',
              'createdDateTime',
              'createdDateTime desc',
              'createdUsing',
              'createdUsing desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'status',
              'status desc',
              'memberType',
              'memberType desc',
              'scheduleInfo',
              'scheduleInfo desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilitySchedule-id': 'string',
          '$select?': type(
            "'id' | 'appScopeId' | 'createdDateTime' | 'createdUsing' | 'directoryScopeId' | 'modifiedDateTime' | 'principalId' | 'roleDefinitionId' | 'status' | 'memberType' | 'scheduleInfo' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'appScope' | 'directoryScope' | 'principal' | 'roleDefinition'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure.input(type({ 'unifiedRoleEligibilitySchedule-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(
        type({
          'unifiedRoleEligibilitySchedule-id': 'string',
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
