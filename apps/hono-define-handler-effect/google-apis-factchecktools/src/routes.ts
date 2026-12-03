import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of this publisher. For instance, "Awesome Fact Checks".',
    }),
  ),
  site: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Host-level site name, without the protocol or "www" prefix. For instance, "awesomefactchecks.com". This value of this field is based purely on the claim review URL.',
    }),
  ),
}).annotate({ description: 'Information about the publisher.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1Publisher = Schema.Schema.Type<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The language this review was written in. For instance, "en" or "de".',
    }),
  ),
  publisher: Schema.optionalKey(
    GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema.annotate({
      description: 'The publisher of this claim review.',
    }),
  ),
  reviewDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the claim was reviewed.' }),
  ),
  textualRating: Schema.optionalKey(
    Schema.String.annotate({ description: 'Textual rating. For instance, "Mostly false".' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of this claim review, if it can be determined.',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of this claim review.' })),
}).annotate({ description: 'Information about a claim review.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReview = Schema.Schema.Type<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema = Schema.Struct({
  claimDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date that the claim was made.' }),
  ),
  claimReview: Schema.optionalKey(
    Schema.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema).annotate({
      description: 'One or more reviews of this claim (namely, a fact-checking article).',
    }),
  ),
  claimant: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A person or organization stating the claim. For instance, "John Doe".',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The claim text. For instance, "Crime has doubled in the last 2 years."',
    }),
  ),
}).annotate({ description: 'Information about the claim.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1Claim = Schema.Schema.Type<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema = Schema.Struct({
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Corresponds to `ClaimReview.itemReviewed.author.image`.',
    }),
  ),
  jobTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Corresponds to `ClaimReview.itemReviewed.author.jobTitle`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A person or organization stating the claim. For instance, "John Doe". Corresponds to `ClaimReview.itemReviewed.author.name`.',
    }),
  ),
  sameAs: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Corresponds to `ClaimReview.itemReviewed.author.sameAs`.',
    }),
  ),
}).annotate({ description: 'Information about the claim author.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthor = Schema.Schema.Type<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema = Schema.Struct({
  bestRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'For numeric ratings, the best value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.bestRating`.',
    }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Corresponds to `ClaimReview.reviewRating.image`.' }),
  ),
  ratingExplanation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Corresponds to `ClaimReview.reviewRating.ratingExplanation`.',
    }),
  ),
  ratingValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'A numeric rating of this claim, in the range worstRating — bestRating inclusive. Corresponds to `ClaimReview.reviewRating.ratingValue`.',
    }),
  ),
  textualRating: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The truthfulness rating as a human-readible short word or phrase. Corresponds to `ClaimReview.reviewRating.alternateName`.',
    }),
  ),
  worstRating: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'For numeric ratings, the worst value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.worstRating`.',
    }),
  ),
}).annotate({ description: 'Information about the claim rating.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimRating = Schema.Schema.Type<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema = Schema.Struct({
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Corresponds to `ClaimReview.author.image`.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the organization that is publishing the fact check. Corresponds to `ClaimReview.author.name`.',
    }),
  ),
}).annotate({ description: 'Information about the claim review author.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthor = Schema.Schema.Type<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema = Schema.Struct({
  claimAppearances: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of links to works in which this claim appears, aside from the one specified in `claim_first_appearance`. Corresponds to `ClaimReview.itemReviewed[@type=Claim].appearance.url`.',
    }),
  ),
  claimAuthor: Schema.optionalKey(
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema.annotate({
      description: 'Info about the author of this claim.',
    }),
  ),
  claimDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date when the claim was made or entered public discourse. Corresponds to `ClaimReview.itemReviewed.datePublished`.',
    }),
  ),
  claimFirstAppearance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to a work in which this claim first appears. Corresponds to `ClaimReview.itemReviewed[@type=Claim].firstAppearance.url`.',
    }),
  ),
  claimLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The location where this claim was made. Corresponds to `ClaimReview.itemReviewed.name`.',
    }),
  ),
  claimReviewed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A short summary of the claim being evaluated. Corresponds to `ClaimReview.claimReviewed`.',
    }),
  ),
  rating: Schema.optionalKey(
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema.annotate({
      description: 'Info about the rating of this claim review.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is optional, and will default to the page URL. We provide this field to allow you the override the default value, but the only permitted override is the page URL plus an optional anchor link ("page jump"). Corresponds to `ClaimReview.url`',
    }),
  ),
}).annotate({
  description:
    'Fields for an individual `ClaimReview` element. Except for sub-messages that group fields together, each of these fields correspond those in https://schema.org/ClaimReview. We list the precise mapping for each field.',
})

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkup = Schema.Schema.Type<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema = Schema.Struct({
  claimReviewAuthor: Schema.optionalKey(
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema.annotate({
      description:
        'Info about the author of this claim review. Similar to the above, semantically these are page-level fields, and each `ClaimReview` on this page will contain the same values.',
    }),
  ),
  claimReviewMarkups: Schema.optionalKey(
    Schema.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema).annotate({
      description:
        'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of this `ClaimReview` markup page resource, in the form of `pages/{page_id}`. Except for update requests, this field is output-only and should not be set by the user.',
    }),
  ),
  pageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
    }),
  ),
  publishDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
    }),
  ),
  versionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
    }),
  ),
}).annotate({ description: 'Holds one or more instances of `ClaimReview` markup for a webpage.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage = Schema.Schema.Type<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema =
  Schema.Struct({
    claims: Schema.optionalKey(
      Schema.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema).annotate({
        description: 'The list of claims and all of their associated information.',
      }),
    ),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
      }),
    ),
  }).annotate({ description: 'Response from searching fact-checked claims.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponse =
  Schema.Schema.Type<
    typeof GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema
  >

export const GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema =
  Schema.Struct({
    claimReviewMarkupPages: Schema.optionalKey(
      Schema.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema).annotate({
        description: 'The result list of pages of `ClaimReview` markup.',
      }),
    ),
    nextPageToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
      }),
    ),
  }).annotate({ description: 'Response from listing `ClaimReview` markup.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponse =
  Schema.Schema.Type<
    typeof GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema
  >

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      maxAgeDays: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
      reviewPublisherSiteFilter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema,
  ),
})

export const getV1alpha1PagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      organization: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema,
  ),
})

export const postV1alpha1PagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  ),
})

export const getV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  ),
})

export const putV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  ),
  response: Schema.toStandardSchemaV1(
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  ),
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})
