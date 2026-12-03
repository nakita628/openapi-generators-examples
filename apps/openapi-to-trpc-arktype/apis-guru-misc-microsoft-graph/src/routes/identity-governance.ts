import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAccessPackageAssignmentCollectionResponseSchema,
  MicrosoftGraphAccessPackageAssignmentFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema,
  MicrosoftGraphAccessPackageAssignmentPolicySchema,
  MicrosoftGraphAccessPackageAssignmentRequestCollectionResponseSchema,
  MicrosoftGraphAccessPackageAssignmentRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessPackageAssignmentRequestRequirementsSchema,
  MicrosoftGraphAccessPackageAssignmentRequestSchema,
  MicrosoftGraphAccessPackageAssignmentSchema,
  MicrosoftGraphAccessPackageCatalogCollectionResponseSchema,
  MicrosoftGraphAccessPackageCatalogSchema,
  MicrosoftGraphAccessPackageCollectionResponseSchema,
  MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessPackageQuestionCollectionResponseSchema,
  MicrosoftGraphAccessPackageQuestionSchema,
  MicrosoftGraphAccessPackageSchema,
  MicrosoftGraphAccessPackageSubjectSchema,
  MicrosoftGraphAccessReviewHistoryDefinitionCollectionResponseSchema,
  MicrosoftGraphAccessReviewHistoryDefinitionSchema,
  MicrosoftGraphAccessReviewHistoryInstanceCollectionResponseSchema,
  MicrosoftGraphAccessReviewHistoryInstanceSchema,
  MicrosoftGraphAccessReviewInstanceCollectionResponseSchema,
  MicrosoftGraphAccessReviewInstanceDecisionItemCollectionResponseSchema,
  MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
  MicrosoftGraphAccessReviewInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewInstanceSchema,
  MicrosoftGraphAccessReviewReviewerCollectionResponseSchema,
  MicrosoftGraphAccessReviewReviewerSchema,
  MicrosoftGraphAccessReviewScheduleDefinitionCollectionResponseSchema,
  MicrosoftGraphAccessReviewScheduleDefinitionFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewScheduleDefinitionSchema,
  MicrosoftGraphAccessReviewSetSchema,
  MicrosoftGraphAccessReviewStageCollectionResponseSchema,
  MicrosoftGraphAccessReviewStageFilterByCurrentUserOptionsSchema,
  MicrosoftGraphAccessReviewStageSchema,
  MicrosoftGraphAgreementAcceptanceCollectionResponseSchema,
  MicrosoftGraphAgreementAcceptanceSchema,
  MicrosoftGraphAgreementCollectionResponseSchema,
  MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema,
  MicrosoftGraphAgreementFileLocalizationSchema,
  MicrosoftGraphAgreementFileSchema,
  MicrosoftGraphAgreementFileVersionCollectionResponseSchema,
  MicrosoftGraphAgreementFileVersionSchema,
  MicrosoftGraphAgreementSchema,
  MicrosoftGraphAppConsentApprovalRouteSchema,
  MicrosoftGraphAppConsentRequestCollectionResponseSchema,
  MicrosoftGraphAppConsentRequestSchema,
  MicrosoftGraphApprovalCollectionResponseSchema,
  MicrosoftGraphApprovalFilterByCurrentUserOptionsSchema,
  MicrosoftGraphApprovalSchema,
  MicrosoftGraphApprovalStageCollectionResponseSchema,
  MicrosoftGraphApprovalStageSchema,
  MicrosoftGraphConnectedOrganizationCollectionResponseSchema,
  MicrosoftGraphConnectedOrganizationSchema,
  MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphEntitlementManagementSchema,
  MicrosoftGraphEntitlementManagementSettingsSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphGroupCollectionResponseSchema,
  MicrosoftGraphIdentityGovernanceSchema,
  MicrosoftGraphTermsOfUseContainerSchema,
  MicrosoftGraphUserConsentRequestCollectionResponseSchema,
  MicrosoftGraphUserConsentRequestSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const identityGovernanceRouter = t.router({
  getIdentityGovernance: t.procedure
    .input(
      type({
        '$select?': type("'accessReviews' | 'appConsent' | 'termsOfUse' | 'entitlementManagement'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'accessReviews' | 'appConsent' | 'termsOfUse' | 'entitlementManagement'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphIdentityGovernanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernance: t.procedure
    .input(MicrosoftGraphIdentityGovernanceSchema)
    .output(MicrosoftGraphIdentityGovernanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviews: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'definitions' | 'historyDefinitions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'definitions' | 'historyDefinitions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessReviewSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviews: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceAccessReviews: t.procedure
    .input(MicrosoftGraphAccessReviewSetSchema)
    .output(MicrosoftGraphAccessReviewSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitions: t.procedure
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
            'additionalNotificationRecipients',
            'additionalNotificationRecipients desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'descriptionForAdmins',
            'descriptionForAdmins desc',
            'descriptionForReviewers',
            'descriptionForReviewers desc',
            'displayName',
            'displayName desc',
            'fallbackReviewers',
            'fallbackReviewers desc',
            'instanceEnumerationScope',
            'instanceEnumerationScope desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'reviewers',
            'reviewers desc',
            'scope',
            'scope desc',
            'settings',
            'settings desc',
            'stageSettings',
            'stageSettings desc',
            'status',
            'status desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'additionalNotificationRecipients' | 'createdBy' | 'createdDateTime' | 'descriptionForAdmins' | 'descriptionForReviewers' | 'displayName' | 'fallbackReviewers' | 'instanceEnumerationScope' | 'lastModifiedDateTime' | 'reviewers' | 'scope' | 'settings' | 'stageSettings' | 'status' | 'instances'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'instances'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessReviewScheduleDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceAccessReviewsDefinitions: t.procedure
    .input(MicrosoftGraphAccessReviewScheduleDefinitionSchema)
    .output(MicrosoftGraphAccessReviewScheduleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsMicrosoftGraphFilterByCurrentUserOnOn: t.procedure
    .input(
      type({
        on: MicrosoftGraphAccessReviewScheduleDefinitionFilterByCurrentUserOptionsSchema,
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          "'id' | 'additionalNotificationRecipients' | 'createdBy' | 'createdDateTime' | 'descriptionForAdmins' | 'descriptionForReviewers' | 'displayName' | 'fallbackReviewers' | 'instanceEnumerationScope' | 'lastModifiedDateTime' | 'reviewers' | 'scope' | 'settings' | 'stageSettings' | 'status' | 'instances'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'additionalNotificationRecipients',
            'additionalNotificationRecipients desc',
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'descriptionForAdmins',
            'descriptionForAdmins desc',
            'descriptionForReviewers',
            'descriptionForReviewers desc',
            'displayName',
            'displayName desc',
            'fallbackReviewers',
            'fallbackReviewers desc',
            'instanceEnumerationScope',
            'instanceEnumerationScope desc',
            'lastModifiedDateTime',
            'lastModifiedDateTime desc',
            'reviewers',
            'reviewers desc',
            'scope',
            'scope desc',
            'settings',
            'settings desc',
            'stageSettings',
            'stageSettings desc',
            'status',
            'status desc',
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
            type(MicrosoftGraphAccessReviewScheduleDefinitionSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(
      type({
        'accessReviewScheduleDefinition-id': 'string',
        '$select?': type(
          "'id' | 'additionalNotificationRecipients' | 'createdBy' | 'createdDateTime' | 'descriptionForAdmins' | 'descriptionForReviewers' | 'displayName' | 'fallbackReviewers' | 'instanceEnumerationScope' | 'lastModifiedDateTime' | 'reviewers' | 'scope' | 'settings' | 'stageSettings' | 'status' | 'instances'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'instances'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessReviewScheduleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(type({ 'accessReviewScheduleDefinition-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionId: t.procedure
    .input(
      type({
        'accessReviewScheduleDefinition-id': 'string',
        body: MicrosoftGraphAccessReviewScheduleDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphAccessReviewScheduleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstances:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'endDateTime' | 'endDateTime desc' | 'fallbackReviewers' | 'fallbackReviewers desc' | 'reviewers' | 'reviewers desc' | 'scope' | 'scope desc' | 'startDateTime' | 'startDateTime desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'endDateTime' | 'fallbackReviewers' | 'reviewers' | 'scope' | 'startDateTime' | 'status' | 'contactedReviewers' | 'decisions' | 'stages'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'contactedReviewers' | 'decisions' | 'stages'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstances:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          body: MicrosoftGraphAccessReviewInstanceSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesCount:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          on: MicrosoftGraphAccessReviewInstanceFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'endDateTime' | 'fallbackReviewers' | 'reviewers' | 'scope' | 'startDateTime' | 'status' | 'contactedReviewers' | 'decisions' | 'stages'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            "'id' | 'id desc' | 'endDateTime' | 'endDateTime desc' | 'fallbackReviewers' | 'fallbackReviewers desc' | 'reviewers' | 'reviewers desc' | 'scope' | 'scope desc' | 'startDateTime' | 'startDateTime desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphAccessReviewInstanceSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          '$select?': type(
            "'id' | 'endDateTime' | 'fallbackReviewers' | 'reviewers' | 'scope' | 'startDateTime' | 'status' | 'contactedReviewers' | 'decisions' | 'stages'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'contactedReviewers' | 'decisions' | 'stages'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          body: MicrosoftGraphAccessReviewInstanceSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewers:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'userPrincipalName' | 'userPrincipalName desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id' | 'createdDateTime' | 'displayName' | 'userPrincipalName'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewReviewerCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewers:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          body: MicrosoftGraphAccessReviewReviewerSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewReviewerSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersCount:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewReviewer-id': 'string',
          '$select?': type("'id' | 'createdDateTime' | 'displayName' | 'userPrincipalName'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewReviewerSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewReviewer-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdContactedReviewersAccessReviewReviewerId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewReviewer-id': 'string',
          body: MicrosoftGraphAccessReviewReviewerSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewReviewerSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisions:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'accessReviewId',
              'accessReviewId desc',
              'appliedBy',
              'appliedBy desc',
              'appliedDateTime',
              'appliedDateTime desc',
              'applyResult',
              'applyResult desc',
              'decision',
              'decision desc',
              'justification',
              'justification desc',
              'principal',
              'principal desc',
              'principalLink',
              'principalLink desc',
              'recommendation',
              'recommendation desc',
              'resource',
              'resource desc',
              'resourceLink',
              'resourceLink desc',
              'reviewedBy',
              'reviewedBy desc',
              'reviewedDateTime',
              'reviewedDateTime desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'accessReviewId' | 'appliedBy' | 'appliedDateTime' | 'applyResult' | 'decision' | 'justification' | 'principal' | 'principalLink' | 'recommendation' | 'resource' | 'resourceLink' | 'reviewedBy' | 'reviewedDateTime'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisions:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsCount:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          on: MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'accessReviewId' | 'appliedBy' | 'appliedDateTime' | 'applyResult' | 'decision' | 'justification' | 'principal' | 'principalLink' | 'recommendation' | 'resource' | 'resourceLink' | 'reviewedBy' | 'reviewedDateTime'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'accessReviewId',
              'accessReviewId desc',
              'appliedBy',
              'appliedBy desc',
              'appliedDateTime',
              'appliedDateTime desc',
              'applyResult',
              'applyResult desc',
              'decision',
              'decision desc',
              'justification',
              'justification desc',
              'principal',
              'principal desc',
              'principalLink',
              'principalLink desc',
              'recommendation',
              'recommendation desc',
              'resource',
              'resource desc',
              'resourceLink',
              'resourceLink desc',
              'reviewedBy',
              'reviewedBy desc',
              'reviewedDateTime',
              'reviewedDateTime desc',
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
              type(MicrosoftGraphAccessReviewInstanceDecisionItemSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewInstanceDecisionItem-id': 'string',
          '$select?': type(
            "'id' | 'accessReviewId' | 'appliedBy' | 'appliedDateTime' | 'applyResult' | 'decision' | 'justification' | 'principal' | 'principalLink' | 'recommendation' | 'resource' | 'resourceLink' | 'reviewedBy' | 'reviewedDateTime'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewInstanceDecisionItem-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewInstanceDecisionItem-id': 'string',
          body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphAcceptRecommendations:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphApplyDecisions:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphBatchRecordDecisions:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'decision?': 'string | null',
          'justification?': 'string | null',
          'principalId?': 'string | null',
          'resourceId?': 'string | null',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphResetDecisions:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphSendReminder:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdMicrosoftGraphStop:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStages:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'endDateTime' | 'endDateTime desc' | 'fallbackReviewers' | 'fallbackReviewers desc' | 'reviewers' | 'reviewers desc' | 'startDateTime' | 'startDateTime desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'endDateTime' | 'fallbackReviewers' | 'reviewers' | 'startDateTime' | 'status' | 'decisions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'decisions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessReviewStageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStages:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          body: MicrosoftGraphAccessReviewStageSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesCount:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          on: MicrosoftGraphAccessReviewStageFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'endDateTime' | 'fallbackReviewers' | 'reviewers' | 'startDateTime' | 'status' | 'decisions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            "'id' | 'id desc' | 'endDateTime' | 'endDateTime desc' | 'fallbackReviewers' | 'fallbackReviewers desc' | 'reviewers' | 'reviewers desc' | 'startDateTime' | 'startDateTime desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphAccessReviewStageSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
          '$select?': type(
            "'id' | 'endDateTime' | 'fallbackReviewers' | 'reviewers' | 'startDateTime' | 'status' | 'decisions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'decisions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessReviewStageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
          body: MicrosoftGraphAccessReviewStageSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisions:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'accessReviewId',
              'accessReviewId desc',
              'appliedBy',
              'appliedBy desc',
              'appliedDateTime',
              'appliedDateTime desc',
              'applyResult',
              'applyResult desc',
              'decision',
              'decision desc',
              'justification',
              'justification desc',
              'principal',
              'principal desc',
              'principalLink',
              'principalLink desc',
              'recommendation',
              'recommendation desc',
              'resource',
              'resource desc',
              'resourceLink',
              'resourceLink desc',
              'reviewedBy',
              'reviewedBy desc',
              'reviewedDateTime',
              'reviewedDateTime desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'accessReviewId' | 'appliedBy' | 'appliedDateTime' | 'applyResult' | 'decision' | 'justification' | 'principal' | 'principalLink' | 'recommendation' | 'resource' | 'resourceLink' | 'reviewedBy' | 'reviewedDateTime'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisions:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
          body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsCount:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
          on: MicrosoftGraphAccessReviewInstanceDecisionItemFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'accessReviewId' | 'appliedBy' | 'appliedDateTime' | 'applyResult' | 'decision' | 'justification' | 'principal' | 'principalLink' | 'recommendation' | 'resource' | 'resourceLink' | 'reviewedBy' | 'reviewedDateTime'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'accessReviewId',
              'accessReviewId desc',
              'appliedBy',
              'appliedBy desc',
              'appliedDateTime',
              'appliedDateTime desc',
              'applyResult',
              'applyResult desc',
              'decision',
              'decision desc',
              'justification',
              'justification desc',
              'principal',
              'principal desc',
              'principalLink',
              'principalLink desc',
              'recommendation',
              'recommendation desc',
              'resource',
              'resource desc',
              'resourceLink',
              'resourceLink desc',
              'reviewedBy',
              'reviewedBy desc',
              'reviewedDateTime',
              'reviewedDateTime desc',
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
              type(MicrosoftGraphAccessReviewInstanceDecisionItemSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
          'accessReviewInstanceDecisionItem-id': 'string',
          '$select?': type(
            "'id' | 'accessReviewId' | 'appliedBy' | 'appliedDateTime' | 'applyResult' | 'decision' | 'justification' | 'principal' | 'principalLink' | 'recommendation' | 'resource' | 'resourceLink' | 'reviewedBy' | 'reviewedDateTime'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
          'accessReviewInstanceDecisionItem-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdDecisionsAccessReviewInstanceDecisionItemId:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
          'accessReviewInstanceDecisionItem-id': 'string',
          body: MicrosoftGraphAccessReviewInstanceDecisionItemSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewInstanceDecisionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdInstancesAccessReviewInstanceIdStagesAccessReviewStageIdMicrosoftGraphStop:
    t.procedure
      .input(
        type({
          'accessReviewScheduleDefinition-id': 'string',
          'accessReviewInstance-id': 'string',
          'accessReviewStage-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsDefinitionsAccessReviewScheduleDefinitionIdMicrosoftGraphStop:
    t.procedure.input(type({ 'accessReviewScheduleDefinition-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsHistoryDefinitions: t.procedure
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
            'createdBy',
            'createdBy desc',
            'createdDateTime',
            'createdDateTime desc',
            'decisions',
            'decisions desc',
            'displayName',
            'displayName desc',
            'reviewHistoryPeriodEndDateTime',
            'reviewHistoryPeriodEndDateTime desc',
            'reviewHistoryPeriodStartDateTime',
            'reviewHistoryPeriodStartDateTime desc',
            'scheduleSettings',
            'scheduleSettings desc',
            'scopes',
            'scopes desc',
            'status',
            'status desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'decisions' | 'displayName' | 'reviewHistoryPeriodEndDateTime' | 'reviewHistoryPeriodStartDateTime' | 'scheduleSettings' | 'scopes' | 'status' | 'instances'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'instances'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessReviewHistoryDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceAccessReviewsHistoryDefinitions: t.procedure
    .input(MicrosoftGraphAccessReviewHistoryDefinitionSchema)
    .output(MicrosoftGraphAccessReviewHistoryDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId: t.procedure
    .input(
      type({
        'accessReviewHistoryDefinition-id': 'string',
        '$select?': type(
          "'id' | 'createdBy' | 'createdDateTime' | 'decisions' | 'displayName' | 'reviewHistoryPeriodEndDateTime' | 'reviewHistoryPeriodStartDateTime' | 'scheduleSettings' | 'scopes' | 'status' | 'instances'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'instances'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessReviewHistoryDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId:
    t.procedure.input(type({ 'accessReviewHistoryDefinition-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionId: t.procedure
    .input(
      type({
        'accessReviewHistoryDefinition-id': 'string',
        body: MicrosoftGraphAccessReviewHistoryDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphAccessReviewHistoryDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstances:
    t.procedure
      .input(
        type({
          'accessReviewHistoryDefinition-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'downloadUri' | 'downloadUri desc' | 'expirationDateTime' | 'expirationDateTime desc' | 'fulfilledDateTime' | 'fulfilledDateTime desc' | 'reviewHistoryPeriodEndDateTime' | 'reviewHistoryPeriodEndDateTime desc' | 'reviewHistoryPeriodStartDateTime' | 'reviewHistoryPeriodStartDateTime desc' | 'runDateTime' | 'runDateTime desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'downloadUri' | 'expirationDateTime' | 'fulfilledDateTime' | 'reviewHistoryPeriodEndDateTime' | 'reviewHistoryPeriodStartDateTime' | 'runDateTime' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewHistoryInstanceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstances:
    t.procedure
      .input(
        type({
          'accessReviewHistoryDefinition-id': 'string',
          body: MicrosoftGraphAccessReviewHistoryInstanceSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewHistoryInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesCount:
    t.procedure
      .input(
        type({
          'accessReviewHistoryDefinition-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        type({
          'accessReviewHistoryDefinition-id': 'string',
          'accessReviewHistoryInstance-id': 'string',
          '$select?': type(
            "'id' | 'downloadUri' | 'expirationDateTime' | 'fulfilledDateTime' | 'reviewHistoryPeriodEndDateTime' | 'reviewHistoryPeriodStartDateTime' | 'runDateTime' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessReviewHistoryInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        type({
          'accessReviewHistoryDefinition-id': 'string',
          'accessReviewHistoryInstance-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceId:
    t.procedure
      .input(
        type({
          'accessReviewHistoryDefinition-id': 'string',
          'accessReviewHistoryInstance-id': 'string',
          body: MicrosoftGraphAccessReviewHistoryInstanceSchema,
        }),
      )
      .output(MicrosoftGraphAccessReviewHistoryInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAccessReviewsHistoryDefinitionsAccessReviewHistoryDefinitionIdInstancesAccessReviewHistoryInstanceIdMicrosoftGraphGenerateDownloadUri:
    t.procedure
      .input(
        type({
          'accessReviewHistoryDefinition-id': 'string',
          'accessReviewHistoryInstance-id': 'string',
        }),
      )
      .output(type(MicrosoftGraphAccessReviewHistoryInstanceSchema).or(type(type({})).or('null')))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsent: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'appConsentRequests'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'appConsentRequests'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAppConsentApprovalRouteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAppConsent: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceAppConsent: t.procedure
    .input(MicrosoftGraphAppConsentApprovalRouteSchema)
    .output(MicrosoftGraphAppConsentApprovalRouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequests: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'appDisplayName' | 'appDisplayName desc' | 'appId' | 'appId desc' | 'pendingScopes' | 'pendingScopes desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appDisplayName' | 'appId' | 'pendingScopes' | 'userConsentRequests'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'userConsentRequests'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAppConsentRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceAppConsentAppConsentRequests: t.procedure
    .input(MicrosoftGraphAppConsentRequestSchema)
    .output(MicrosoftGraphAppConsentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequestsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'appDisplayName' | 'appId' | 'pendingScopes' | 'userConsentRequests'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            "'id' | 'id desc' | 'appDisplayName' | 'appDisplayName desc' | 'appId' | 'appId desc' | 'pendingScopes' | 'pendingScopes desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphAppConsentRequestSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(
      type({
        'appConsentRequest-id': 'string',
        '$select?': type(
          "'id' | 'appDisplayName' | 'appId' | 'pendingScopes' | 'userConsentRequests'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'userConsentRequests'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAppConsentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(type({ 'appConsentRequest-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestId: t.procedure
    .input(type({ 'appConsentRequest-id': 'string', body: MicrosoftGraphAppConsentRequestSchema }))
    .output(MicrosoftGraphAppConsentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequests:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'approvalId' | 'approvalId desc' | 'completedDateTime' | 'completedDateTime desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'customData' | 'customData desc' | 'status' | 'status desc' | 'reason' | 'reason desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'approvalId' | 'completedDateTime' | 'createdBy' | 'createdDateTime' | 'customData' | 'status' | 'reason' | 'approval'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'approval'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUserConsentRequestCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequests:
    t.procedure
      .input(
        type({ 'appConsentRequest-id': 'string', body: MicrosoftGraphUserConsentRequestSchema }),
      )
      .output(MicrosoftGraphUserConsentRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsCount:
    t.procedure
      .input(type({ 'appConsentRequest-id': 'string', '$search?': 'string', '$filter?': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          on: MicrosoftGraphConsentRequestFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'approvalId' | 'completedDateTime' | 'createdBy' | 'createdDateTime' | 'customData' | 'status' | 'reason' | 'approval'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            "'id' | 'id desc' | 'approvalId' | 'approvalId desc' | 'completedDateTime' | 'completedDateTime desc' | 'createdBy' | 'createdBy desc' | 'createdDateTime' | 'createdDateTime desc' | 'customData' | 'customData desc' | 'status' | 'status desc' | 'reason' | 'reason desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphUserConsentRequestSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          'userConsentRequest-id': 'string',
          '$select?': type(
            "'id' | 'approvalId' | 'completedDateTime' | 'createdBy' | 'createdDateTime' | 'customData' | 'status' | 'reason' | 'approval'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'approval'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphUserConsentRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(type({ 'appConsentRequest-id': 'string', 'userConsentRequest-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestId:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          'userConsentRequest-id': 'string',
          body: MicrosoftGraphUserConsentRequestSchema,
        }),
      )
      .output(MicrosoftGraphUserConsentRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          'userConsentRequest-id': 'string',
          '$select?': type("'id' | 'stages'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'stages'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphApprovalSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(type({ 'appConsentRequest-id': 'string', 'userConsentRequest-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApproval:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          'userConsentRequest-id': 'string',
          body: MicrosoftGraphApprovalSchema,
        }),
      )
      .output(MicrosoftGraphApprovalSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStages:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          'userConsentRequest-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'assignedToMe' | 'assignedToMe desc' | 'displayName' | 'displayName desc' | 'justification' | 'justification desc' | 'reviewedBy' | 'reviewedBy desc' | 'reviewedDateTime' | 'reviewedDateTime desc' | 'reviewResult' | 'reviewResult desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'assignedToMe' | 'displayName' | 'justification' | 'reviewedBy' | 'reviewedDateTime' | 'reviewResult' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphApprovalStageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStages:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          'userConsentRequest-id': 'string',
          body: MicrosoftGraphApprovalStageSchema,
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesCount:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          'userConsentRequest-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          'userConsentRequest-id': 'string',
          'approvalStage-id': 'string',
          '$select?': type(
            "'id' | 'assignedToMe' | 'displayName' | 'justification' | 'reviewedBy' | 'reviewedDateTime' | 'reviewResult' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          'userConsentRequest-id': 'string',
          'approvalStage-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceAppConsentAppConsentRequestsAppConsentRequestIdUserConsentRequestsUserConsentRequestIdApprovalStagesApprovalStageId:
    t.procedure
      .input(
        type({
          'appConsentRequest-id': 'string',
          'userConsentRequest-id': 'string',
          'approvalStage-id': 'string',
          body: MicrosoftGraphApprovalStageSchema,
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagement: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'accessPackageAssignmentApprovals' | 'accessPackages' | 'assignmentPolicies' | 'assignmentRequests' | 'assignments' | 'catalogs' | 'connectedOrganizations' | 'settings'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'accessPackageAssignmentApprovals' | 'accessPackages' | 'assignmentPolicies' | 'assignmentRequests' | 'assignments' | 'catalogs' | 'connectedOrganizations' | 'settings'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphEntitlementManagementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagement: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceEntitlementManagement: t.procedure
    .input(MicrosoftGraphEntitlementManagementSchema)
    .output(MicrosoftGraphEntitlementManagementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovals: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'stages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'stages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphApprovalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovals: t.procedure
    .input(MicrosoftGraphApprovalSchema)
    .output(MicrosoftGraphApprovalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphApprovalFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type("'id' | 'stages'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type("'id' | 'id desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphApprovalSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId: t.procedure
    .input(
      type({
        'approval-id': 'string',
        '$select?': type("'id' | 'stages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'stages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphApprovalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId:
    t.procedure.input(type({ 'approval-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalId:
    t.procedure
      .input(type({ 'approval-id': 'string', body: MicrosoftGraphApprovalSchema }))
      .output(MicrosoftGraphApprovalSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStages:
    t.procedure
      .input(
        type({
          'approval-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'assignedToMe' | 'assignedToMe desc' | 'displayName' | 'displayName desc' | 'justification' | 'justification desc' | 'reviewedBy' | 'reviewedBy desc' | 'reviewedDateTime' | 'reviewedDateTime desc' | 'reviewResult' | 'reviewResult desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'assignedToMe' | 'displayName' | 'justification' | 'reviewedBy' | 'reviewedDateTime' | 'reviewResult' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphApprovalStageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStages:
    t.procedure
      .input(type({ 'approval-id': 'string', body: MicrosoftGraphApprovalStageSchema }))
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesCount:
    t.procedure
      .input(type({ 'approval-id': 'string', '$search?': 'string', '$filter?': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(
        type({
          'approval-id': 'string',
          'approvalStage-id': 'string',
          '$select?': type(
            "'id' | 'assignedToMe' | 'displayName' | 'justification' | 'reviewedBy' | 'reviewedDateTime' | 'reviewResult' | 'status'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(type({ 'approval-id': 'string', 'approvalStage-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackageAssignmentApprovalsApprovalIdStagesApprovalStageId:
    t.procedure
      .input(
        type({
          'approval-id': 'string',
          'approvalStage-id': 'string',
          body: MicrosoftGraphApprovalStageSchema,
        }),
      )
      .output(MicrosoftGraphApprovalStageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackages: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isHidden' | 'isHidden desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAccessPackages: t.procedure
    .input(MicrosoftGraphAccessPackageSchema)
    .output(MicrosoftGraphAccessPackageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isHidden' | 'isHidden desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphAccessPackageSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(
      type({
        'accessPackage-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessPackageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(type({ 'accessPackage-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageId: t.procedure
    .input(type({ 'accessPackage-id': 'string', body: MicrosoftGraphAccessPackageSchema }))
    .output(MicrosoftGraphAccessPackageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWith:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isHidden' | 'isHidden desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithCount:
    t.procedure
      .input(type({ 'accessPackage-id': 'string', '$search?': 'string', '$filter?': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithAccessPackageId1:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackage-id1': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'allowedTargetScope',
              'allowedTargetScope desc',
              'automaticRequestSettings',
              'automaticRequestSettings desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'expiration',
              'expiration desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'requestApprovalSettings',
              'requestApprovalSettings desc',
              'requestorSettings',
              'requestorSettings desc',
              'reviewSettings',
              'reviewSettings desc',
              'specificAllowedTargets',
              'specificAllowedTargets desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'allowedTargetScope' | 'automaticRequestSettings' | 'createdDateTime' | 'description' | 'displayName' | 'expiration' | 'modifiedDateTime' | 'requestApprovalSettings' | 'requestorSettings' | 'reviewSettings' | 'specificAllowedTargets' | 'accessPackage' | 'catalog' | 'questions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackage' | 'catalog' | 'questions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesCount:
    t.procedure
      .input(type({ 'accessPackage-id': 'string', '$search?': 'string', '$filter?': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          '$select?': type(
            "'id' | 'allowedTargetScope' | 'automaticRequestSettings' | 'createdDateTime' | 'description' | 'displayName' | 'expiration' | 'modifiedDateTime' | 'requestApprovalSettings' | 'requestorSettings' | 'reviewSettings' | 'specificAllowedTargets' | 'accessPackage' | 'catalog' | 'questions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackage' | 'catalog' | 'questions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(type({ 'accessPackage-id': 'string', 'accessPackageAssignmentPolicy-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          '$select?': type(
            "'id' | 'catalogType' | 'createdDateTime' | 'description' | 'displayName' | 'isExternallyVisible' | 'modifiedDateTime' | 'state' | 'accessPackages'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackages'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'isAnswerEditable' | 'isAnswerEditable desc' | 'isRequired' | 'isRequired desc' | 'localizations' | 'localizations desc' | 'sequence' | 'sequence desc' | 'text' | 'text desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'isAnswerEditable' | 'isRequired' | 'localizations' | 'sequence' | 'text'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          'accessPackageQuestion-id': 'string',
          '$select?': type(
            "'id' | 'isAnswerEditable' | 'isRequired' | 'localizations' | 'sequence' | 'text'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          'accessPackageQuestion-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          'accessPackageQuestion-id': 'string',
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdCatalog: t.procedure
    .input(
      type({
        'accessPackage-id': 'string',
        '$select?': type(
          "'id' | 'catalogType' | 'createdDateTime' | 'description' | 'displayName' | 'isExternallyVisible' | 'modifiedDateTime' | 'state' | 'accessPackages'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'accessPackages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessPackageCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackages:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isHidden' | 'isHidden desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesCount:
    t.procedure
      .input(type({ 'accessPackage-id': 'string', '$search?': 'string', '$filter?': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isHidden' | 'isHidden desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(type({ 'accessPackage-id': 'string', '@odata.id?': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleAccessPackagesAccessPackageId1Ref:
    t.procedure
      .input(
        type({ 'accessPackage-id': 'string', 'accessPackage-id1': 'string', '@id?': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroups:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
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
              'assignedLabels',
              'assignedLabels desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'classification',
              'classification desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'expirationDateTime',
              'expirationDateTime desc',
              'groupTypes',
              'groupTypes desc',
              'hasMembersWithLicenseErrors',
              'hasMembersWithLicenseErrors desc',
              'isAssignableToRole',
              'isAssignableToRole desc',
              'licenseProcessingState',
              'licenseProcessingState desc',
              'mail',
              'mail desc',
              'mailEnabled',
              'mailEnabled desc',
              'mailNickname',
              'mailNickname desc',
              'membershipRule',
              'membershipRule desc',
              'membershipRuleProcessingState',
              'membershipRuleProcessingState desc',
              'onPremisesDomainName',
              'onPremisesDomainName desc',
              'onPremisesLastSyncDateTime',
              'onPremisesLastSyncDateTime desc',
              'onPremisesNetBiosName',
              'onPremisesNetBiosName desc',
              'onPremisesProvisioningErrors',
              'onPremisesProvisioningErrors desc',
              'onPremisesSamAccountName',
              'onPremisesSamAccountName desc',
              'onPremisesSecurityIdentifier',
              'onPremisesSecurityIdentifier desc',
              'onPremisesSyncEnabled',
              'onPremisesSyncEnabled desc',
              'preferredDataLocation',
              'preferredDataLocation desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'proxyAddresses',
              'proxyAddresses desc',
              'renewedDateTime',
              'renewedDateTime desc',
              'securityEnabled',
              'securityEnabled desc',
              'securityIdentifier',
              'securityIdentifier desc',
              'theme',
              'theme desc',
              'visibility',
              'visibility desc',
              'allowExternalSenders',
              'allowExternalSenders desc',
              'autoSubscribeNewMembers',
              'autoSubscribeNewMembers desc',
              'hideFromAddressLists',
              'hideFromAddressLists desc',
              'hideFromOutlookClients',
              'hideFromOutlookClients desc',
              'isSubscribedByMail',
              'isSubscribedByMail desc',
              'unseenCount',
              'unseenCount desc',
              'isArchived',
              'isArchived desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            type.enumerated(
              'id',
              'deletedDateTime',
              'assignedLabels',
              'assignedLicenses',
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'expirationDateTime',
              'groupTypes',
              'hasMembersWithLicenseErrors',
              'isAssignableToRole',
              'licenseProcessingState',
              'mail',
              'mailEnabled',
              'mailNickname',
              'membershipRule',
              'membershipRuleProcessingState',
              'onPremisesDomainName',
              'onPremisesLastSyncDateTime',
              'onPremisesNetBiosName',
              'onPremisesProvisioningErrors',
              'onPremisesSamAccountName',
              'onPremisesSecurityIdentifier',
              'onPremisesSyncEnabled',
              'preferredDataLocation',
              'preferredLanguage',
              'proxyAddresses',
              'renewedDateTime',
              'securityEnabled',
              'securityIdentifier',
              'theme',
              'visibility',
              'allowExternalSenders',
              'autoSubscribeNewMembers',
              'hideFromAddressLists',
              'hideFromOutlookClients',
              'isSubscribedByMail',
              'unseenCount',
              'isArchived',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            type.enumerated(
              '*',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphGroupCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsCount:
    t.procedure
      .input(type({ 'accessPackage-id': 'string', '$search?': 'string', '$filter?': 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        type({
          'accessPackage-id': 'string',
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
              'assignedLabels',
              'assignedLabels desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'classification',
              'classification desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'expirationDateTime',
              'expirationDateTime desc',
              'groupTypes',
              'groupTypes desc',
              'hasMembersWithLicenseErrors',
              'hasMembersWithLicenseErrors desc',
              'isAssignableToRole',
              'isAssignableToRole desc',
              'licenseProcessingState',
              'licenseProcessingState desc',
              'mail',
              'mail desc',
              'mailEnabled',
              'mailEnabled desc',
              'mailNickname',
              'mailNickname desc',
              'membershipRule',
              'membershipRule desc',
              'membershipRuleProcessingState',
              'membershipRuleProcessingState desc',
              'onPremisesDomainName',
              'onPremisesDomainName desc',
              'onPremisesLastSyncDateTime',
              'onPremisesLastSyncDateTime desc',
              'onPremisesNetBiosName',
              'onPremisesNetBiosName desc',
              'onPremisesProvisioningErrors',
              'onPremisesProvisioningErrors desc',
              'onPremisesSamAccountName',
              'onPremisesSamAccountName desc',
              'onPremisesSecurityIdentifier',
              'onPremisesSecurityIdentifier desc',
              'onPremisesSyncEnabled',
              'onPremisesSyncEnabled desc',
              'preferredDataLocation',
              'preferredDataLocation desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'proxyAddresses',
              'proxyAddresses desc',
              'renewedDateTime',
              'renewedDateTime desc',
              'securityEnabled',
              'securityEnabled desc',
              'securityIdentifier',
              'securityIdentifier desc',
              'theme',
              'theme desc',
              'visibility',
              'visibility desc',
              'allowExternalSenders',
              'allowExternalSenders desc',
              'autoSubscribeNewMembers',
              'autoSubscribeNewMembers desc',
              'hideFromAddressLists',
              'hideFromAddressLists desc',
              'hideFromOutlookClients',
              'hideFromOutlookClients desc',
              'isSubscribedByMail',
              'isSubscribedByMail desc',
              'unseenCount',
              'unseenCount desc',
              'isArchived',
              'isArchived desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(type({ 'accessPackage-id': 'string', '@odata.id?': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdIncompatibleGroupsGroupIdRef:
    t.procedure
      .input(type({ 'accessPackage-id': 'string', 'group-id': 'string', '@id?': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAccessPackagesAccessPackageIdMicrosoftGraphGetApplicablePolicyRequirements:
    t.procedure
      .input(type({ 'accessPackage-id': 'string' }))
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphAccessPackageAssignmentRequestRequirementsSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPolicies: t.procedure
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
            'allowedTargetScope',
            'allowedTargetScope desc',
            'automaticRequestSettings',
            'automaticRequestSettings desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'expiration',
            'expiration desc',
            'modifiedDateTime',
            'modifiedDateTime desc',
            'requestApprovalSettings',
            'requestApprovalSettings desc',
            'requestorSettings',
            'requestorSettings desc',
            'reviewSettings',
            'reviewSettings desc',
            'specificAllowedTargets',
            'specificAllowedTargets desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'allowedTargetScope' | 'automaticRequestSettings' | 'createdDateTime' | 'description' | 'displayName' | 'expiration' | 'modifiedDateTime' | 'requestApprovalSettings' | 'requestorSettings' | 'reviewSettings' | 'specificAllowedTargets' | 'accessPackage' | 'catalog' | 'questions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'accessPackage' | 'catalog' | 'questions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAssignmentPolicies: t.procedure
    .input(MicrosoftGraphAccessPackageAssignmentPolicySchema)
    .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentPolicy-id': 'string',
          '$select?': type(
            "'id' | 'allowedTargetScope' | 'automaticRequestSettings' | 'createdDateTime' | 'description' | 'displayName' | 'expiration' | 'modifiedDateTime' | 'requestApprovalSettings' | 'requestorSettings' | 'reviewSettings' | 'specificAllowedTargets' | 'accessPackage' | 'catalog' | 'questions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackage' | 'catalog' | 'questions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentPolicy-id': 'string',
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure.input(type({ 'accessPackageAssignmentPolicy-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentPolicy-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentPolicy-id': 'string',
          '$select?': type(
            "'id' | 'catalogType' | 'createdDateTime' | 'description' | 'displayName' | 'isExternallyVisible' | 'modifiedDateTime' | 'state' | 'accessPackages'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackages'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentPolicy-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'isAnswerEditable' | 'isAnswerEditable desc' | 'isRequired' | 'isRequired desc' | 'localizations' | 'localizations desc' | 'sequence' | 'sequence desc' | 'text' | 'text desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'isAnswerEditable' | 'isRequired' | 'localizations' | 'sequence' | 'text'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentPolicy-id': 'string',
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentPolicy-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentPolicy-id': 'string',
          'accessPackageQuestion-id': 'string',
          '$select?': type(
            "'id' | 'isAnswerEditable' | 'isRequired' | 'localizations' | 'sequence' | 'text'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentPolicy-id': 'string',
          'accessPackageQuestion-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentPolicy-id': 'string',
          'accessPackageQuestion-id': 'string',
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequests: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'answers' | 'answers desc' | 'completedDateTime' | 'completedDateTime desc' | 'createdDateTime' | 'createdDateTime desc' | 'requestType' | 'requestType desc' | 'schedule' | 'schedule desc' | 'state' | 'state desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'answers' | 'completedDateTime' | 'createdDateTime' | 'requestType' | 'schedule' | 'state' | 'status' | 'accessPackage' | 'assignment' | 'requestor'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'accessPackage' | 'assignment' | 'requestor'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessPackageAssignmentRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAssignmentRequests: t.procedure
    .input(MicrosoftGraphAccessPackageAssignmentRequestSchema)
    .output(MicrosoftGraphAccessPackageAssignmentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphAccessPackageAssignmentRequestFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'answers' | 'completedDateTime' | 'createdDateTime' | 'requestType' | 'schedule' | 'state' | 'status' | 'accessPackage' | 'assignment' | 'requestor'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            "'id' | 'id desc' | 'answers' | 'answers desc' | 'completedDateTime' | 'completedDateTime desc' | 'createdDateTime' | 'createdDateTime desc' | 'requestType' | 'requestType desc' | 'schedule' | 'schedule desc' | 'state' | 'state desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphAccessPackageAssignmentRequestSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentRequest-id': 'string',
          '$select?': type(
            "'id' | 'answers' | 'completedDateTime' | 'createdDateTime' | 'requestType' | 'schedule' | 'state' | 'status' | 'accessPackage' | 'assignment' | 'requestor'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackage' | 'assignment' | 'requestor'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure.input(type({ 'accessPackageAssignmentRequest-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestId:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentRequest-id': 'string',
          body: MicrosoftGraphAccessPackageAssignmentRequestSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdAccessPackage:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentRequest-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdAssignment:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentRequest-id': 'string',
          '$select?': type(
            "'id' | 'expiredDateTime' | 'schedule' | 'state' | 'status' | 'accessPackage' | 'assignmentPolicy' | 'target'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackage' | 'assignmentPolicy' | 'target'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdMicrosoftGraphCancel:
    t.procedure.input(type({ 'accessPackageAssignmentRequest-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdMicrosoftGraphReprocess:
    t.procedure.input(type({ 'accessPackageAssignmentRequest-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentRequestsAccessPackageAssignmentRequestIdRequestor:
    t.procedure
      .input(
        type({
          'accessPackageAssignmentRequest-id': 'string',
          '$select?': type(
            "'id' | 'displayName' | 'email' | 'objectId' | 'onPremisesSecurityIdentifier' | 'principalName' | 'subjectType' | 'connectedOrganization'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'connectedOrganization'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageSubjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignments: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'expiredDateTime' | 'expiredDateTime desc' | 'schedule' | 'schedule desc' | 'state' | 'state desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'expiredDateTime' | 'schedule' | 'state' | 'status' | 'accessPackage' | 'assignmentPolicy' | 'target'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'accessPackage' | 'assignmentPolicy' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessPackageAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementAssignments: t.procedure
    .input(MicrosoftGraphAccessPackageAssignmentSchema)
    .output(MicrosoftGraphAccessPackageAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphAdditionalAccess: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          "'id' | 'expiredDateTime' | 'schedule' | 'state' | 'status' | 'accessPackage' | 'assignmentPolicy' | 'target'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          "'id' | 'id desc' | 'expiredDateTime' | 'expiredDateTime desc' | 'schedule' | 'schedule desc' | 'state' | 'state desc' | 'status' | 'status desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphAccessPackageAssignmentSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphAdditionalAccessAccessPackageIdAccessPackageIdIncompatibleAccessPackageIdIncompatibleAccessPackageId:
    t.procedure
      .input(
        type({
          accessPackageId: 'string | null',
          incompatibleAccessPackageId: 'string | null',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'expiredDateTime' | 'schedule' | 'state' | 'status' | 'accessPackage' | 'assignmentPolicy' | 'target'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            "'id' | 'id desc' | 'expiredDateTime' | 'expiredDateTime desc' | 'schedule' | 'schedule desc' | 'state' | 'state desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphAccessPackageAssignmentSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          on: MicrosoftGraphAccessPackageAssignmentFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'expiredDateTime' | 'schedule' | 'state' | 'status' | 'accessPackage' | 'assignmentPolicy' | 'target'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            "'id' | 'id desc' | 'expiredDateTime' | 'expiredDateTime desc' | 'schedule' | 'schedule desc' | 'state' | 'state desc' | 'status' | 'status desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphAccessPackageAssignmentSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(
      type({
        'accessPackageAssignment-id': 'string',
        '$select?': type(
          "'id' | 'expiredDateTime' | 'schedule' | 'state' | 'status' | 'accessPackage' | 'assignmentPolicy' | 'target'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'accessPackage' | 'assignmentPolicy' | 'target'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessPackageAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(type({ 'accessPackageAssignment-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentId: t.procedure
    .input(
      type({
        'accessPackageAssignment-id': 'string',
        body: MicrosoftGraphAccessPackageAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphAccessPackageAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdAccessPackage:
    t.procedure
      .input(
        type({
          'accessPackageAssignment-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdAssignmentPolicy:
    t.procedure
      .input(
        type({
          'accessPackageAssignment-id': 'string',
          '$select?': type(
            "'id' | 'allowedTargetScope' | 'automaticRequestSettings' | 'createdDateTime' | 'description' | 'displayName' | 'expiration' | 'modifiedDateTime' | 'requestApprovalSettings' | 'requestorSettings' | 'reviewSettings' | 'specificAllowedTargets' | 'accessPackage' | 'catalog' | 'questions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackage' | 'catalog' | 'questions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdMicrosoftGraphReprocess:
    t.procedure.input(type({ 'accessPackageAssignment-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementAssignmentsAccessPackageAssignmentIdTarget: t.procedure
    .input(
      type({
        'accessPackageAssignment-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'email' | 'objectId' | 'onPremisesSecurityIdentifier' | 'principalName' | 'subjectType' | 'connectedOrganization'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'connectedOrganization'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessPackageSubjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogs: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'catalogType' | 'catalogType desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isExternallyVisible' | 'isExternallyVisible desc' | 'modifiedDateTime' | 'modifiedDateTime desc' | 'state' | 'state desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'catalogType' | 'createdDateTime' | 'description' | 'displayName' | 'isExternallyVisible' | 'modifiedDateTime' | 'state' | 'accessPackages'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'accessPackages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessPackageCatalogCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementCatalogs: t.procedure
    .input(MicrosoftGraphAccessPackageCatalogSchema)
    .output(MicrosoftGraphAccessPackageCatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(
      type({
        'accessPackageCatalog-id': 'string',
        '$select?': type(
          "'id' | 'catalogType' | 'createdDateTime' | 'description' | 'displayName' | 'isExternallyVisible' | 'modifiedDateTime' | 'state' | 'accessPackages'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'accessPackages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAccessPackageCatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(type({ 'accessPackageCatalog-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogId: t.procedure
    .input(
      type({ 'accessPackageCatalog-id': 'string', body: MicrosoftGraphAccessPackageCatalogSchema }),
    )
    .output(MicrosoftGraphAccessPackageCatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackages:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isHidden' | 'isHidden desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackages:
    t.procedure
      .input(type({ 'accessPackageCatalog-id': 'string', body: MicrosoftGraphAccessPackageSchema }))
      .output(MicrosoftGraphAccessPackageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesCount:
    t.procedure
      .input(
        type({ 'accessPackageCatalog-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          on: MicrosoftGraphAccessPackageFilterByCurrentUserOptionsSchema,
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isHidden' | 'isHidden desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphAccessPackageSchema).or(type(type({})).or('null')),
            ).array(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(type({ 'accessPackageCatalog-id': 'string', 'accessPackage-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageId:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          body: MicrosoftGraphAccessPackageSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWith:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isHidden' | 'isHidden desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithCount:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAccessPackagesIncompatibleWithAccessPackageId1:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackage-id1': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            type.enumerated(
              'id',
              'id desc',
              'allowedTargetScope',
              'allowedTargetScope desc',
              'automaticRequestSettings',
              'automaticRequestSettings desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'expiration',
              'expiration desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'requestApprovalSettings',
              'requestApprovalSettings desc',
              'requestorSettings',
              'requestorSettings desc',
              'reviewSettings',
              'reviewSettings desc',
              'specificAllowedTargets',
              'specificAllowedTargets desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'allowedTargetScope' | 'automaticRequestSettings' | 'createdDateTime' | 'description' | 'displayName' | 'expiration' | 'modifiedDateTime' | 'requestApprovalSettings' | 'requestorSettings' | 'reviewSettings' | 'specificAllowedTargets' | 'accessPackage' | 'catalog' | 'questions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackage' | 'catalog' | 'questions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicyCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPolicies:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesCount:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          '$select?': type(
            "'id' | 'allowedTargetScope' | 'automaticRequestSettings' | 'createdDateTime' | 'description' | 'displayName' | 'expiration' | 'modifiedDateTime' | 'requestApprovalSettings' | 'requestorSettings' | 'reviewSettings' | 'specificAllowedTargets' | 'accessPackage' | 'catalog' | 'questions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackage' | 'catalog' | 'questions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyId:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          body: MicrosoftGraphAccessPackageAssignmentPolicySchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageAssignmentPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdAccessPackage:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdCatalog:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          '$select?': type(
            "'id' | 'catalogType' | 'createdDateTime' | 'description' | 'displayName' | 'isExternallyVisible' | 'modifiedDateTime' | 'state' | 'accessPackages'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackages'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'isAnswerEditable' | 'isAnswerEditable desc' | 'isRequired' | 'isRequired desc' | 'localizations' | 'localizations desc' | 'sequence' | 'sequence desc' | 'text' | 'text desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'isAnswerEditable' | 'isRequired' | 'localizations' | 'sequence' | 'text'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestions:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsCount:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          'accessPackageQuestion-id': 'string',
          '$select?': type(
            "'id' | 'isAnswerEditable' | 'isRequired' | 'localizations' | 'sequence' | 'text'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          'accessPackageQuestion-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdAssignmentPoliciesAccessPackageAssignmentPolicyIdQuestionsAccessPackageQuestionId:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackageAssignmentPolicy-id': 'string',
          'accessPackageQuestion-id': 'string',
          body: MicrosoftGraphAccessPackageQuestionSchema,
        }),
      )
      .output(MicrosoftGraphAccessPackageQuestionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdCatalog:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '$select?': type(
            "'id' | 'catalogType' | 'createdDateTime' | 'description' | 'displayName' | 'isExternallyVisible' | 'modifiedDateTime' | 'state' | 'accessPackages'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'accessPackages'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageCatalogSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackages:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isHidden' | 'isHidden desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'isHidden' | 'modifiedDateTime' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            "'*' | 'accessPackagesIncompatibleWith' | 'assignmentPolicies' | 'catalog' | 'incompatibleAccessPackages' | 'incompatibleGroups'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAccessPackageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesCount:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isHidden' | 'isHidden desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesRef:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '@odata.id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleAccessPackagesAccessPackageId1Ref:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'accessPackage-id1': 'string',
          '@id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroups:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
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
              'assignedLabels',
              'assignedLabels desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'classification',
              'classification desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'expirationDateTime',
              'expirationDateTime desc',
              'groupTypes',
              'groupTypes desc',
              'hasMembersWithLicenseErrors',
              'hasMembersWithLicenseErrors desc',
              'isAssignableToRole',
              'isAssignableToRole desc',
              'licenseProcessingState',
              'licenseProcessingState desc',
              'mail',
              'mail desc',
              'mailEnabled',
              'mailEnabled desc',
              'mailNickname',
              'mailNickname desc',
              'membershipRule',
              'membershipRule desc',
              'membershipRuleProcessingState',
              'membershipRuleProcessingState desc',
              'onPremisesDomainName',
              'onPremisesDomainName desc',
              'onPremisesLastSyncDateTime',
              'onPremisesLastSyncDateTime desc',
              'onPremisesNetBiosName',
              'onPremisesNetBiosName desc',
              'onPremisesProvisioningErrors',
              'onPremisesProvisioningErrors desc',
              'onPremisesSamAccountName',
              'onPremisesSamAccountName desc',
              'onPremisesSecurityIdentifier',
              'onPremisesSecurityIdentifier desc',
              'onPremisesSyncEnabled',
              'onPremisesSyncEnabled desc',
              'preferredDataLocation',
              'preferredDataLocation desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'proxyAddresses',
              'proxyAddresses desc',
              'renewedDateTime',
              'renewedDateTime desc',
              'securityEnabled',
              'securityEnabled desc',
              'securityIdentifier',
              'securityIdentifier desc',
              'theme',
              'theme desc',
              'visibility',
              'visibility desc',
              'allowExternalSenders',
              'allowExternalSenders desc',
              'autoSubscribeNewMembers',
              'autoSubscribeNewMembers desc',
              'hideFromAddressLists',
              'hideFromAddressLists desc',
              'hideFromOutlookClients',
              'hideFromOutlookClients desc',
              'isSubscribedByMail',
              'isSubscribedByMail desc',
              'unseenCount',
              'unseenCount desc',
              'isArchived',
              'isArchived desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            type.enumerated(
              'id',
              'deletedDateTime',
              'assignedLabels',
              'assignedLicenses',
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'expirationDateTime',
              'groupTypes',
              'hasMembersWithLicenseErrors',
              'isAssignableToRole',
              'licenseProcessingState',
              'mail',
              'mailEnabled',
              'mailNickname',
              'membershipRule',
              'membershipRuleProcessingState',
              'onPremisesDomainName',
              'onPremisesLastSyncDateTime',
              'onPremisesNetBiosName',
              'onPremisesProvisioningErrors',
              'onPremisesSamAccountName',
              'onPremisesSecurityIdentifier',
              'onPremisesSyncEnabled',
              'preferredDataLocation',
              'preferredLanguage',
              'proxyAddresses',
              'renewedDateTime',
              'securityEnabled',
              'securityIdentifier',
              'theme',
              'visibility',
              'allowExternalSenders',
              'autoSubscribeNewMembers',
              'hideFromAddressLists',
              'hideFromOutlookClients',
              'isSubscribedByMail',
              'unseenCount',
              'isArchived',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type(
            type.enumerated(
              '*',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphGroupCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsCount:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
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
              'assignedLabels',
              'assignedLabels desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'classification',
              'classification desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'expirationDateTime',
              'expirationDateTime desc',
              'groupTypes',
              'groupTypes desc',
              'hasMembersWithLicenseErrors',
              'hasMembersWithLicenseErrors desc',
              'isAssignableToRole',
              'isAssignableToRole desc',
              'licenseProcessingState',
              'licenseProcessingState desc',
              'mail',
              'mail desc',
              'mailEnabled',
              'mailEnabled desc',
              'mailNickname',
              'mailNickname desc',
              'membershipRule',
              'membershipRule desc',
              'membershipRuleProcessingState',
              'membershipRuleProcessingState desc',
              'onPremisesDomainName',
              'onPremisesDomainName desc',
              'onPremisesLastSyncDateTime',
              'onPremisesLastSyncDateTime desc',
              'onPremisesNetBiosName',
              'onPremisesNetBiosName desc',
              'onPremisesProvisioningErrors',
              'onPremisesProvisioningErrors desc',
              'onPremisesSamAccountName',
              'onPremisesSamAccountName desc',
              'onPremisesSecurityIdentifier',
              'onPremisesSecurityIdentifier desc',
              'onPremisesSyncEnabled',
              'onPremisesSyncEnabled desc',
              'preferredDataLocation',
              'preferredDataLocation desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'proxyAddresses',
              'proxyAddresses desc',
              'renewedDateTime',
              'renewedDateTime desc',
              'securityEnabled',
              'securityEnabled desc',
              'securityIdentifier',
              'securityIdentifier desc',
              'theme',
              'theme desc',
              'visibility',
              'visibility desc',
              'allowExternalSenders',
              'allowExternalSenders desc',
              'autoSubscribeNewMembers',
              'autoSubscribeNewMembers desc',
              'hideFromAddressLists',
              'hideFromAddressLists desc',
              'hideFromOutlookClients',
              'hideFromOutlookClients desc',
              'isSubscribedByMail',
              'isSubscribedByMail desc',
              'unseenCount',
              'unseenCount desc',
              'isArchived',
              'isArchived desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(StringCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsRef:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          '@odata.id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdIncompatibleGroupsGroupIdRef:
    t.procedure
      .input(
        type({
          'accessPackageCatalog-id': 'string',
          'accessPackage-id': 'string',
          'group-id': 'string',
          '@id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementCatalogsAccessPackageCatalogIdAccessPackagesAccessPackageIdMicrosoftGraphGetApplicablePolicyRequirements:
    t.procedure
      .input(type({ 'accessPackageCatalog-id': 'string', 'accessPackage-id': 'string' }))
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({
            'value?': type(
              type(MicrosoftGraphAccessPackageAssignmentRequestRequirementsSchema).or(
                type(type({})).or('null'),
              ),
            ).array(),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'identitySources' | 'identitySources desc' | 'modifiedDateTime' | 'modifiedDateTime desc' | 'state' | 'state desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'description' | 'displayName' | 'identitySources' | 'modifiedDateTime' | 'state' | 'externalSponsors' | 'internalSponsors'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'externalSponsors' | 'internalSponsors'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphConnectedOrganizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizations: t.procedure
    .input(MicrosoftGraphConnectedOrganizationSchema)
    .output(MicrosoftGraphConnectedOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'description' | 'displayName' | 'identitySources' | 'modifiedDateTime' | 'state' | 'externalSponsors' | 'internalSponsors'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'externalSponsors' | 'internalSponsors'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphConnectedOrganizationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure.input(type({ 'connectedOrganization-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationId:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
          body: MicrosoftGraphConnectedOrganizationSchema,
        }),
      )
      .output(MicrosoftGraphConnectedOrganizationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsors:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsors:
    t.procedure
      .input(
        type({ 'connectedOrganization-id': 'string', body: MicrosoftGraphDirectoryObjectSchema }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsCount:
    t.procedure
      .input(
        type({ 'connectedOrganization-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsRef:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsRef:
    t.procedure
      .input(type({ 'connectedOrganization-id': 'string', '@odata.id?': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        type({ 'connectedOrganization-id': 'string', 'isSyncedFromOnPremises?': 'boolean | null' }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({ 'value?': type(MicrosoftGraphExtensionPropertySchema).array() }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphGetByIds:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
          'ids?': 'string[]',
          'types?': type('string | null').array(),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({ 'value?': type(MicrosoftGraphDirectoryObjectSchema).array() }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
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
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdExternalSponsorsDirectoryObjectIdRef:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
          'directoryObject-id': 'string',
          '@id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsors:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsors:
    t.procedure
      .input(
        type({ 'connectedOrganization-id': 'string', body: MicrosoftGraphDirectoryObjectSchema }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsCount:
    t.procedure
      .input(
        type({ 'connectedOrganization-id': 'string', '$search?': 'string', '$filter?': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsRef:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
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
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsRef:
    t.procedure
      .input(type({ 'connectedOrganization-id': 'string', '@odata.id?': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphGetAvailableExtensionProperties:
    t.procedure
      .input(
        type({ 'connectedOrganization-id': 'string', 'isSyncedFromOnPremises?': 'boolean | null' }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({ 'value?': type(MicrosoftGraphExtensionPropertySchema).array() }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphGetByIds:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
          'ids?': 'string[]',
          'types?': type('string | null').array(),
        }),
      )
      .output(
        type(BaseCollectionPaginationCountResponseSchema).and(
          type({ 'value?': type(MicrosoftGraphDirectoryObjectSchema).array() }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsMicrosoftGraphValidateProperties:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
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
  deleteIdentityGovernanceEntitlementManagementConnectedOrganizationsConnectedOrganizationIdInternalSponsorsDirectoryObjectIdRef:
    t.procedure
      .input(
        type({
          'connectedOrganization-id': 'string',
          'directoryObject-id': 'string',
          '@id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceEntitlementManagementSettings: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'durationUntilExternalUserDeletedAfterBlocked' | 'externalUserLifecycleAction'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphEntitlementManagementSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceEntitlementManagementSettings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceEntitlementManagementSettings: t.procedure
    .input(MicrosoftGraphEntitlementManagementSettingsSchema)
    .output(MicrosoftGraphEntitlementManagementSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUse: t.procedure
    .input(
      type({
        '$select?': type("'id' | 'agreementAcceptances' | 'agreements'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'agreementAcceptances' | 'agreements'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphTermsOfUseContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUse: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityGovernanceTermsOfUse: t.procedure
    .input(MicrosoftGraphTermsOfUseContainerSchema)
    .output(MicrosoftGraphTermsOfUseContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementAcceptances: t.procedure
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
            'agreementFileId',
            'agreementFileId desc',
            'agreementId',
            'agreementId desc',
            'deviceDisplayName',
            'deviceDisplayName desc',
            'deviceId',
            'deviceId desc',
            'deviceOSType',
            'deviceOSType desc',
            'deviceOSVersion',
            'deviceOSVersion desc',
            'expirationDateTime',
            'expirationDateTime desc',
            'recordedDateTime',
            'recordedDateTime desc',
            'state',
            'state desc',
            'userDisplayName',
            'userDisplayName desc',
            'userEmail',
            'userEmail desc',
            'userId',
            'userId desc',
            'userPrincipalName',
            'userPrincipalName desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'agreementFileId' | 'agreementId' | 'deviceDisplayName' | 'deviceId' | 'deviceOSType' | 'deviceOSVersion' | 'expirationDateTime' | 'recordedDateTime' | 'state' | 'userDisplayName' | 'userEmail' | 'userId' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementAcceptances: t.procedure
    .input(MicrosoftGraphAgreementAcceptanceSchema)
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementAcceptancesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      type({
        'agreementAcceptance-id': 'string',
        '$select?': type(
          "'id' | 'agreementFileId' | 'agreementId' | 'deviceDisplayName' | 'deviceId' | 'deviceOSType' | 'deviceOSVersion' | 'expirationDateTime' | 'recordedDateTime' | 'state' | 'userDisplayName' | 'userEmail' | 'userId' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(type({ 'agreementAcceptance-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      type({ 'agreementAcceptance-id': 'string', body: MicrosoftGraphAgreementAcceptanceSchema }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreements: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'isPerDeviceAcceptanceRequired' | 'isPerDeviceAcceptanceRequired desc' | 'isViewingBeforeAcceptanceRequired' | 'isViewingBeforeAcceptanceRequired desc' | 'termsExpiration' | 'termsExpiration desc' | 'userReacceptRequiredFrequency' | 'userReacceptRequiredFrequency desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'displayName' | 'isPerDeviceAcceptanceRequired' | 'isViewingBeforeAcceptanceRequired' | 'termsExpiration' | 'userReacceptRequiredFrequency' | 'acceptances' | 'file' | 'files'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'acceptances' | 'file' | 'files'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreements: t.procedure
    .input(MicrosoftGraphAgreementSchema)
    .output(MicrosoftGraphAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'isPerDeviceAcceptanceRequired' | 'isViewingBeforeAcceptanceRequired' | 'termsExpiration' | 'userReacceptRequiredFrequency' | 'acceptances' | 'file' | 'files'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'acceptances' | 'file' | 'files'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(type({ 'agreement-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementId: t.procedure
    .input(type({ 'agreement-id': 'string', body: MicrosoftGraphAgreementSchema }))
    .output(MicrosoftGraphAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptances: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'agreementFileId',
            'agreementFileId desc',
            'agreementId',
            'agreementId desc',
            'deviceDisplayName',
            'deviceDisplayName desc',
            'deviceId',
            'deviceId desc',
            'deviceOSType',
            'deviceOSType desc',
            'deviceOSVersion',
            'deviceOSVersion desc',
            'expirationDateTime',
            'expirationDateTime desc',
            'recordedDateTime',
            'recordedDateTime desc',
            'state',
            'state desc',
            'userDisplayName',
            'userDisplayName desc',
            'userEmail',
            'userEmail desc',
            'userId',
            'userId desc',
            'userPrincipalName',
            'userPrincipalName desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'agreementFileId' | 'agreementId' | 'deviceDisplayName' | 'deviceId' | 'deviceOSType' | 'deviceOSVersion' | 'expirationDateTime' | 'recordedDateTime' | 'state' | 'userDisplayName' | 'userEmail' | 'userId' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptances: t.procedure
    .input(type({ 'agreement-id': 'string', body: MicrosoftGraphAgreementAcceptanceSchema }))
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesCount: t.procedure
    .input(type({ 'agreement-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementAcceptance-id': 'string',
        '$select?': type(
          "'id' | 'agreementFileId' | 'agreementId' | 'deviceDisplayName' | 'deviceId' | 'deviceOSType' | 'deviceOSVersion' | 'expirationDateTime' | 'recordedDateTime' | 'state' | 'userDisplayName' | 'userEmail' | 'userId' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId:
    t.procedure
      .input(type({ 'agreement-id': 'string', 'agreementAcceptance-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdAcceptancesAgreementAcceptanceId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementAcceptance-id': 'string',
          body: MicrosoftGraphAgreementAcceptanceSchema,
        }),
      )
      .output(MicrosoftGraphAgreementAcceptanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language' | 'localizations'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'localizations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(type({ 'agreement-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFile: t.procedure
    .input(type({ 'agreement-id': 'string', body: MicrosoftGraphAgreementFileSchema }))
    .output(MicrosoftGraphAgreementFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'fileData' | 'fileData desc' | 'fileName' | 'fileName desc' | 'isDefault' | 'isDefault desc' | 'isMajorVersion' | 'isMajorVersion desc' | 'language' | 'language desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'versions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizations: t.procedure
    .input(type({ 'agreement-id': 'string', body: MicrosoftGraphAgreementFileLocalizationSchema }))
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsCount: t.procedure
    .input(type({ 'agreement-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language' | 'versions'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'versions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphAgreementFileLocalizationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(type({ 'agreement-id': 'string', 'agreementFileLocalization-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          body: MicrosoftGraphAgreementFileLocalizationSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileLocalizationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'fileData' | 'fileData desc' | 'fileName' | 'fileName desc' | 'isDefault' | 'isDefault desc' | 'isMajorVersion' | 'isMajorVersion desc' | 'language' | 'language desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsCount:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFiles: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'fileData' | 'fileData desc' | 'fileName' | 'fileName desc' | 'isDefault' | 'isDefault desc' | 'isMajorVersion' | 'isMajorVersion desc' | 'language' | 'language desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'versions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFiles: t.procedure
    .input(type({ 'agreement-id': 'string', body: MicrosoftGraphAgreementFileLocalizationSchema }))
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesCount: t.procedure
    .input(type({ 'agreement-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'versions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId:
    t.procedure
      .input(type({ 'agreement-id': 'string', 'agreementFileLocalization-id': 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          body: MicrosoftGraphAgreementFileLocalizationSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileLocalizationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type(
            "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'fileData' | 'fileData desc' | 'fileName' | 'fileName desc' | 'isDefault' | 'isDefault desc' | 'isMajorVersion' | 'isMajorVersion desc' | 'language' | 'language desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type(
            "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsCount:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityGovernanceTermsOfUseAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
