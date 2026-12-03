import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of this publisher. For instance, "Awesome Fact Checks".'),
      ),
      site: v.pipe(
        v.string(),
        v.description(
          'Host-level site name, without the protocol or "www" prefix. For instance, "awesomefactchecks.com". This value of this field is based purely on the claim review URL.',
        ),
      ),
    }),
  ),
  v.description('Information about the publisher.'),
)

export type GoogleFactcheckingFactchecktoolsV1alpha1Publisher = v.InferOutput<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description('The language this review was written in. For instance, "en" or "de".'),
      ),
      publisher: v.pipe(
        GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema,
        v.description('The publisher of this claim review.'),
      ),
      reviewDate: v.pipe(v.string(), v.description('The date the claim was reviewed.')),
      textualRating: v.pipe(
        v.string(),
        v.description('Textual rating. For instance, "Mostly false".'),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of this claim review, if it can be determined.'),
      ),
      url: v.pipe(v.string(), v.description('The URL of this claim review.')),
    }),
  ),
  v.description('Information about a claim review.'),
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReview = v.InferOutput<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema = v.pipe(
  v.partial(
    v.object({
      claimDate: v.pipe(v.string(), v.description('The date that the claim was made.')),
      claimReview: v.pipe(
        v.array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema),
        v.description('One or more reviews of this claim (namely, a fact-checking article).'),
      ),
      claimant: v.pipe(
        v.string(),
        v.description('A person or organization stating the claim. For instance, "John Doe".'),
      ),
      text: v.pipe(
        v.string(),
        v.description('The claim text. For instance, "Crime has doubled in the last 2 years."'),
      ),
    }),
  ),
  v.description('Information about the claim.'),
)

export type GoogleFactcheckingFactchecktoolsV1alpha1Claim = v.InferOutput<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema = v.pipe(
  v.partial(
    v.object({
      imageUrl: v.pipe(
        v.string(),
        v.description('Corresponds to `ClaimReview.itemReviewed.author.image`.'),
      ),
      jobTitle: v.pipe(
        v.string(),
        v.description('Corresponds to `ClaimReview.itemReviewed.author.jobTitle`.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A person or organization stating the claim. For instance, "John Doe". Corresponds to `ClaimReview.itemReviewed.author.name`.',
        ),
      ),
      sameAs: v.pipe(
        v.string(),
        v.description('Corresponds to `ClaimReview.itemReviewed.author.sameAs`.'),
      ),
    }),
  ),
  v.description('Information about the claim author.'),
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthor = v.InferOutput<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema = v.pipe(
  v.partial(
    v.object({
      bestRating: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'For numeric ratings, the best value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.bestRating`.',
        ),
      ),
      imageUrl: v.pipe(
        v.string(),
        v.description('Corresponds to `ClaimReview.reviewRating.image`.'),
      ),
      ratingExplanation: v.pipe(
        v.string(),
        v.description('Corresponds to `ClaimReview.reviewRating.ratingExplanation`.'),
      ),
      ratingValue: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'A numeric rating of this claim, in the range worstRating — bestRating inclusive. Corresponds to `ClaimReview.reviewRating.ratingValue`.',
        ),
      ),
      textualRating: v.pipe(
        v.string(),
        v.description(
          'The truthfulness rating as a human-readible short word or phrase. Corresponds to `ClaimReview.reviewRating.alternateName`.',
        ),
      ),
      worstRating: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'For numeric ratings, the worst value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.worstRating`.',
        ),
      ),
    }),
  ),
  v.description('Information about the claim rating.'),
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimRating = v.InferOutput<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema = v.pipe(
  v.partial(
    v.object({
      imageUrl: v.pipe(v.string(), v.description('Corresponds to `ClaimReview.author.image`.')),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the organization that is publishing the fact check. Corresponds to `ClaimReview.author.name`.',
        ),
      ),
    }),
  ),
  v.description('Information about the claim review author.'),
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthor = v.InferOutput<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema = v.pipe(
  v.partial(
    v.object({
      claimAppearances: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of links to works in which this claim appears, aside from the one specified in `claim_first_appearance`. Corresponds to `ClaimReview.itemReviewed[@type=Claim].appearance.url`.',
        ),
      ),
      claimAuthor: v.pipe(
        GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema,
        v.description('Info about the author of this claim.'),
      ),
      claimDate: v.pipe(
        v.string(),
        v.description(
          'The date when the claim was made or entered public discourse. Corresponds to `ClaimReview.itemReviewed.datePublished`.',
        ),
      ),
      claimFirstAppearance: v.pipe(
        v.string(),
        v.description(
          'A link to a work in which this claim first appears. Corresponds to `ClaimReview.itemReviewed[@type=Claim].firstAppearance.url`.',
        ),
      ),
      claimLocation: v.pipe(
        v.string(),
        v.description(
          'The location where this claim was made. Corresponds to `ClaimReview.itemReviewed.name`.',
        ),
      ),
      claimReviewed: v.pipe(
        v.string(),
        v.description(
          'A short summary of the claim being evaluated. Corresponds to `ClaimReview.claimReviewed`.',
        ),
      ),
      rating: v.pipe(
        GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema,
        v.description('Info about the rating of this claim review.'),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'This field is optional, and will default to the page URL. We provide this field to allow you the override the default value, but the only permitted override is the page URL plus an optional anchor link ("page jump"). Corresponds to `ClaimReview.url`',
        ),
      ),
    }),
  ),
  v.description(
    'Fields for an individual `ClaimReview` element. Except for sub-messages that group fields together, each of these fields correspond those in https://schema.org/ClaimReview. We list the precise mapping for each field.',
  ),
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkup = v.InferOutput<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema = v.pipe(
  v.partial(
    v.object({
      claimReviewAuthor: v.pipe(
        GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema,
        v.description(
          'Info about the author of this claim review. Similar to the above, semantically these are page-level fields, and each `ClaimReview` on this page will contain the same values.',
        ),
      ),
      claimReviewMarkups: v.pipe(
        v.array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema),
        v.description(
          'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of this `ClaimReview` markup page resource, in the form of `pages/{page_id}`. Except for update requests, this field is output-only and should not be set by the user.',
        ),
      ),
      pageUrl: v.pipe(
        v.string(),
        v.description(
          'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
        ),
      ),
      publishDate: v.pipe(
        v.string(),
        v.description(
          'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
        ),
      ),
      versionId: v.pipe(
        v.string(),
        v.description(
          'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
        ),
      ),
    }),
  ),
  v.description('Holds one or more instances of `ClaimReview` markup for a webpage.'),
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage = v.InferOutput<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      claims: v.pipe(
        v.array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema),
        v.description('The list of claims and all of their associated information.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
        ),
      ),
    }),
  ),
  v.description('Response from searching fact-checked claims.'),
)

export type GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponse = v.InferOutput<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema =
  v.pipe(
    v.partial(
      v.object({
        claimReviewMarkupPages: v.pipe(
          v.array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema),
          v.description('The result list of pages of `ClaimReview` markup.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
          ),
        ),
      }),
    ),
    v.description('Response from listing `ClaimReview` markup.'),
  )

export type GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponse =
  v.InferOutput<
    typeof GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema
  >

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      languageCode: v.string(),
      maxAgeDays: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      query: v.string(),
      reviewPublisherSiteFilter: v.string(),
    }),
  ),
  response: GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema,
})

export const getV1alpha1PagesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      organization: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      url: v.string(),
    }),
  ),
  response: GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema,
})

export const postV1alpha1PagesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  response: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
})

export const getV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
})

export const putV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  response: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})
