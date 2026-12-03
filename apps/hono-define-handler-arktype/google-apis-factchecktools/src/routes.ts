import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema = type({
  'name?': type('string').describe(
    'The name of this publisher. For instance, "Awesome Fact Checks".',
  ),
  'site?': type('string').describe(
    'Host-level site name, without the protocol or "www" prefix. For instance, "awesomefactchecks.com". This value of this field is based purely on the claim review URL.',
  ),
}).describe('Information about the publisher.')

export type GoogleFactcheckingFactchecktoolsV1alpha1Publisher =
  typeof GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema.infer

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema = type({
  'languageCode?': type('string').describe(
    'The language this review was written in. For instance, "en" or "de".',
  ),
  'publisher?': GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema.describe(
    'The publisher of this claim review.',
  ),
  'reviewDate?': type('string').describe('The date the claim was reviewed.'),
  'textualRating?': type('string').describe('Textual rating. For instance, "Mostly false".'),
  'title?': type('string').describe('The title of this claim review, if it can be determined.'),
  'url?': type('string').describe('The URL of this claim review.'),
}).describe('Information about a claim review.')

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReview =
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema.infer

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema = type({
  'claimDate?': type('string').describe('The date that the claim was made.'),
  'claimReview?': type(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema)
    .array()
    .describe('One or more reviews of this claim (namely, a fact-checking article).'),
  'claimant?': type('string').describe(
    'A person or organization stating the claim. For instance, "John Doe".',
  ),
  'text?': type('string').describe(
    'The claim text. For instance, "Crime has doubled in the last 2 years."',
  ),
}).describe('Information about the claim.')

export type GoogleFactcheckingFactchecktoolsV1alpha1Claim =
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema.infer

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema = type({
  'imageUrl?': type('string').describe('Corresponds to `ClaimReview.itemReviewed.author.image`.'),
  'jobTitle?': type('string').describe(
    'Corresponds to `ClaimReview.itemReviewed.author.jobTitle`.',
  ),
  'name?': type('string').describe(
    'A person or organization stating the claim. For instance, "John Doe". Corresponds to `ClaimReview.itemReviewed.author.name`.',
  ),
  'sameAs?': type('string').describe('Corresponds to `ClaimReview.itemReviewed.author.sameAs`.'),
}).describe('Information about the claim author.')

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthor =
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema.infer

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema = type({
  'bestRating?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'For numeric ratings, the best value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.bestRating`.',
  ),
  'imageUrl?': type('string').describe('Corresponds to `ClaimReview.reviewRating.image`.'),
  'ratingExplanation?': type('string').describe(
    'Corresponds to `ClaimReview.reviewRating.ratingExplanation`.',
  ),
  'ratingValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A numeric rating of this claim, in the range worstRating — bestRating inclusive. Corresponds to `ClaimReview.reviewRating.ratingValue`.',
  ),
  'textualRating?': type('string').describe(
    'The truthfulness rating as a human-readible short word or phrase. Corresponds to `ClaimReview.reviewRating.alternateName`.',
  ),
  'worstRating?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'For numeric ratings, the worst value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.worstRating`.',
  ),
}).describe('Information about the claim rating.')

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimRating =
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema.infer

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema = type({
  'imageUrl?': type('string').describe('Corresponds to `ClaimReview.author.image`.'),
  'name?': type('string').describe(
    'Name of the organization that is publishing the fact check. Corresponds to `ClaimReview.author.name`.',
  ),
}).describe('Information about the claim review author.')

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthor =
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema.infer

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema = type({
  'claimAppearances?': type('string[]').describe(
    'A list of links to works in which this claim appears, aside from the one specified in `claim_first_appearance`. Corresponds to `ClaimReview.itemReviewed[@type=Claim].appearance.url`.',
  ),
  'claimAuthor?': GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema.describe(
    'Info about the author of this claim.',
  ),
  'claimDate?': type('string').describe(
    'The date when the claim was made or entered public discourse. Corresponds to `ClaimReview.itemReviewed.datePublished`.',
  ),
  'claimFirstAppearance?': type('string').describe(
    'A link to a work in which this claim first appears. Corresponds to `ClaimReview.itemReviewed[@type=Claim].firstAppearance.url`.',
  ),
  'claimLocation?': type('string').describe(
    'The location where this claim was made. Corresponds to `ClaimReview.itemReviewed.name`.',
  ),
  'claimReviewed?': type('string').describe(
    'A short summary of the claim being evaluated. Corresponds to `ClaimReview.claimReviewed`.',
  ),
  'rating?': GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema.describe(
    'Info about the rating of this claim review.',
  ),
  'url?': type('string').describe(
    'This field is optional, and will default to the page URL. We provide this field to allow you the override the default value, but the only permitted override is the page URL plus an optional anchor link ("page jump"). Corresponds to `ClaimReview.url`',
  ),
}).describe(
  'Fields for an individual `ClaimReview` element. Except for sub-messages that group fields together, each of these fields correspond those in https://schema.org/ClaimReview. We list the precise mapping for each field.',
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkup =
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema.infer

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema = type({
  'claimReviewAuthor?': GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema.describe(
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
}).describe('Holds one or more instances of `ClaimReview` markup for a webpage.')

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage =
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema.infer

export const GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema = type({
  'claims?': type(GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema)
    .array()
    .describe('The list of claims and all of their associated information.'),
  'nextPageToken?': type('string').describe(
    'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
  ),
}).describe('Response from searching fact-checked claims.')

export type GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponse =
  typeof GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema.infer

export const GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema =
  type({
    'claimReviewMarkupPages?': type(
      GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
    )
      .array()
      .describe('The result list of pages of `ClaimReview` markup.'),
    'nextPageToken?': type('string').describe(
      'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
    ),
  }).describe('Response from listing `ClaimReview` markup.')

export type GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponse =
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/userinfo.email':
          'See your primary Google Account email address',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/userinfo.email':
          'See your primary Google Account email address',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1alpha1ClaimsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
      'maxAgeDays?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'query?': 'string',
      'reviewPublisherSiteFilter?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema['~standard'],
  },
})

export const getV1alpha1PagesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'organization?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'url?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema['~standard'],
  },
})

export const postV1alpha1PagesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema['~standard'],
  },
  response: {
    '~standard': GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema['~standard'],
  },
})

export const getV1alpha1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema['~standard'],
  },
})

export const putV1alpha1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema['~standard'],
  },
  response: {
    '~standard': GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema['~standard'],
  },
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})
