import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1alpha1Router = t.router({
  getV1alpha1ClaimsSearch: t.procedure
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
        'languageCode?': 'string',
        'maxAgeDays?': 'number.integer',
        'offset?': 'number.integer',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'query?': 'string',
        'reviewPublisherSiteFilter?': 'string',
      }),
    )
    .output(GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1Pages: t.procedure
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
        'offset?': 'number.integer',
        'organization?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'url?': 'string',
      }),
    )
    .output(GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1Pages: t.procedure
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
        'claimReviewAuthor?':
          GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema.describe(
            'Info about the author of this claim review. Similar to the above, semantically these are page-level fields, and each `ClaimReview` on this page will contain the same values.',
          ),
        'claimReviewMarkups?': type(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema)
          .array()
          .describe(
            'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
          ),
        'name?': type('string').describe(
          'The name of this `ClaimReview` markup page resource, in the form of `pages/{page_id}`. Except for update requests, this field is output-only and should not be set by the user.',
        ),
        'pageUrl?': type('string').describe(
          'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
        ),
        'publishDate?': type('string').describe(
          'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
        ),
        'versionId?': type('string').describe(
          'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
        ),
      }),
    )
    .output(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1Name: t.procedure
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
    .output(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1alpha1Name: t.procedure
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
        'claimReviewAuthor?':
          GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema.describe(
            'Info about the author of this claim review. Similar to the above, semantically these are page-level fields, and each `ClaimReview` on this page will contain the same values.',
          ),
        'claimReviewMarkups?': type(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema)
          .array()
          .describe(
            'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
          ),
        'pageUrl?': type('string').describe(
          'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
        ),
        'publishDate?': type('string').describe(
          'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
        ),
        'versionId?': type('string').describe(
          'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
        ),
      }),
    )
    .output(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha1Name: t.procedure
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
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
