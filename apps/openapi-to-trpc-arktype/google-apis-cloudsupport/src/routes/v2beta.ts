import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActorSchema,
  AttachmentSchema,
  CaseClassificationSchema,
  CaseSchema,
  CommentSchema,
  EscalationSchema,
  ListAttachmentsResponseSchema,
  ListCasesResponseSchema,
  ListCommentsResponseSchema,
  MediaSchema,
  SearchCaseClassificationsResponseSchema,
  SearchCasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v2betaRouter = t.router({
  getV2betaCaseClassificationsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'query?': 'string',
      }),
    )
    .output(SearchCaseClassificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaCasesSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'query?': 'string',
      }),
    )
    .output(SearchCasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(CaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'classification?': CaseClassificationSchema.describe(
          'The issue classification applicable to this case.',
        ),
        'contactEmail?': type('string').describe(
          "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
        ),
        'createTime?': type('string').describe('Output only. The time this case was created.'),
        'creator?': ActorSchema.describe(
          'The user who created the case. Note: The name and email will be obfuscated if the case was created by Google Support.',
        ),
        'description?': type('string').describe('A broad description of the issue.'),
        'displayName?': type('string').describe(
          'The short summary of the issue reported in this case.',
        ),
        'escalated?': type('boolean').describe('Whether the case is currently escalated.'),
        'languageCode?': type('string').describe(
          'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
        ),
        'priority?': type("'PRIORITY_UNSPECIFIED' | 'P0' | 'P1' | 'P2' | 'P3' | 'P4'").describe(
          'The priority of this case. If this is set, do not set severity.',
        ),
        'severity?': type("'SEVERITY_UNSPECIFIED' | 'S0' | 'S1' | 'S2' | 'S3' | 'S4'").describe(
          'REMOVED. The severity of this case. Use priority instead.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'NEW' | 'IN_PROGRESS_GOOGLE_SUPPORT' | 'ACTION_REQUIRED' | 'SOLUTION_PROVIDED' | 'CLOSED'",
        ).describe('Output only. The current status of the support case.'),
        'subscriberEmailAddresses?': type('string[]').describe(
          'The email addresses to receive updates on this case.',
        ),
        'testCase?': type('boolean').describe(
          'Whether this case was created for internal API testing and should not be acted on by the support team.',
        ),
        'timeZone?': type('string').describe(
          'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
        ),
        'updateTime?': type('string').describe('Output only. The time this case was last updated.'),
      }),
    )
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameClose: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaNameDownload: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(MediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameEscalate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'escalation?': EscalationSchema.describe(
          'The escalation object to be sent with the escalation request.',
        ),
      }),
    )
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentAttachments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentAttachments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentCases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentCases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'classification?': CaseClassificationSchema.describe(
          'The issue classification applicable to this case.',
        ),
        'contactEmail?': type('string').describe(
          "A user-supplied email address to send case update notifications for. This should only be used in BYOID flows, where we cannot infer the user's email address directly from their EUCs.",
        ),
        'createTime?': type('string').describe('Output only. The time this case was created.'),
        'creator?': ActorSchema.describe(
          'The user who created the case. Note: The name and email will be obfuscated if the case was created by Google Support.',
        ),
        'description?': type('string').describe('A broad description of the issue.'),
        'displayName?': type('string').describe(
          'The short summary of the issue reported in this case.',
        ),
        'escalated?': type('boolean').describe('Whether the case is currently escalated.'),
        'languageCode?': type('string').describe(
          'The language the user has requested to receive support in. This should be a BCP 47 language code (e.g., `"en"`, `"zh-CN"`, `"zh-TW"`, `"ja"`, `"ko"`). If no language or an unsupported language is specified, this field defaults to English (en). Language selection during case creation may affect your available support options. For a list of supported languages and their support working hours, see: https://cloud.google.com/support/docs/language-working-hours',
        ),
        'name?': type('string').describe('The resource name for the case.'),
        'priority?': type("'PRIORITY_UNSPECIFIED' | 'P0' | 'P1' | 'P2' | 'P3' | 'P4'").describe(
          'The priority of this case. If this is set, do not set severity.',
        ),
        'severity?': type("'SEVERITY_UNSPECIFIED' | 'S0' | 'S1' | 'S2' | 'S3' | 'S4'").describe(
          'REMOVED. The severity of this case. Use priority instead.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'NEW' | 'IN_PROGRESS_GOOGLE_SUPPORT' | 'ACTION_REQUIRED' | 'SOLUTION_PROVIDED' | 'CLOSED'",
        ).describe('Output only. The current status of the support case.'),
        'subscriberEmailAddresses?': type('string[]').describe(
          'The email addresses to receive updates on this case.',
        ),
        'testCase?': type('boolean').describe(
          'Whether this case was created for internal API testing and should not be acted on by the support team.',
        ),
        'timeZone?': type('string').describe(
          'The timezone of the user who created the support case. It should be in a format IANA recognizes: https://www.iana.org/time-zones. There is no additional validation done by the API.',
        ),
        'updateTime?': type('string').describe('Output only. The time this case was last updated.'),
      }),
    )
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentComments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListCommentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentComments: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'body?': type('string').describe(
          'The full comment body. Maximum of 12800 characters. This can contain rich text syntax.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time when this comment was created.',
        ),
        'creator?': ActorSchema.describe(
          'Output only. The user or Google Support agent created this comment.',
        ),
        'name?': type('string').describe('Output only. The resource name for the comment.'),
        'plainTextBody?': type('string').describe(
          'Output only. DEPRECATED. An automatically generated plain text version of body with all rich text syntax stripped.',
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
