import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of this publisher. For instance, "Awesome Fact Checks".' })
      .exactOptional(),
    site: z
      .string()
      .meta({
        description:
          'Host-level site name, without the protocol or "www" prefix. For instance, "awesomefactchecks.com". This value of this field is based purely on the claim review URL.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the publisher.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1Publisher = z.infer<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema = z
  .object({
    languageCode: z
      .string()
      .meta({ description: 'The language this review was written in. For instance, "en" or "de".' })
      .exactOptional(),
    publisher: GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema.meta({
      description: 'The publisher of this claim review.',
    }).exactOptional(),
    reviewDate: z
      .string()
      .meta({ description: 'The date the claim was reviewed.' })
      .exactOptional(),
    textualRating: z
      .string()
      .meta({ description: 'Textual rating. For instance, "Mostly false".' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of this claim review, if it can be determined.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL of this claim review.' }).exactOptional(),
  })
  .meta({ description: 'Information about a claim review.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReview = z.infer<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema = z
  .object({
    claimDate: z
      .string()
      .meta({ description: 'The date that the claim was made.' })
      .exactOptional(),
    claimReview: z
      .array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema)
      .meta({ description: 'One or more reviews of this claim (namely, a fact-checking article).' })
      .exactOptional(),
    claimant: z
      .string()
      .meta({
        description: 'A person or organization stating the claim. For instance, "John Doe".',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'The claim text. For instance, "Crime has doubled in the last 2 years."',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the claim.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1Claim = z.infer<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema = z
  .object({
    imageUrl: z
      .string()
      .meta({ description: 'Corresponds to `ClaimReview.itemReviewed.author.image`.' })
      .exactOptional(),
    jobTitle: z
      .string()
      .meta({ description: 'Corresponds to `ClaimReview.itemReviewed.author.jobTitle`.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A person or organization stating the claim. For instance, "John Doe". Corresponds to `ClaimReview.itemReviewed.author.name`.',
      })
      .exactOptional(),
    sameAs: z
      .string()
      .meta({ description: 'Corresponds to `ClaimReview.itemReviewed.author.sameAs`.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the claim author.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthor = z.infer<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema = z
  .object({
    bestRating: z
      .int32()
      .meta({
        description:
          'For numeric ratings, the best value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.bestRating`.',
      })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({ description: 'Corresponds to `ClaimReview.reviewRating.image`.' })
      .exactOptional(),
    ratingExplanation: z
      .string()
      .meta({ description: 'Corresponds to `ClaimReview.reviewRating.ratingExplanation`.' })
      .exactOptional(),
    ratingValue: z
      .int32()
      .meta({
        description:
          'A numeric rating of this claim, in the range worstRating — bestRating inclusive. Corresponds to `ClaimReview.reviewRating.ratingValue`.',
      })
      .exactOptional(),
    textualRating: z
      .string()
      .meta({
        description:
          'The truthfulness rating as a human-readible short word or phrase. Corresponds to `ClaimReview.reviewRating.alternateName`.',
      })
      .exactOptional(),
    worstRating: z
      .int32()
      .meta({
        description:
          'For numeric ratings, the worst value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.worstRating`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the claim rating.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimRating = z.infer<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema = z
  .object({
    imageUrl: z
      .string()
      .meta({ description: 'Corresponds to `ClaimReview.author.image`.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the organization that is publishing the fact check. Corresponds to `ClaimReview.author.name`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about the claim review author.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthor = z.infer<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema = z
  .object({
    claimAppearances: z
      .array(z.string())
      .meta({
        description:
          'A list of links to works in which this claim appears, aside from the one specified in `claim_first_appearance`. Corresponds to `ClaimReview.itemReviewed[@type=Claim].appearance.url`.',
      })
      .exactOptional(),
    claimAuthor: GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema.meta({
      description: 'Info about the author of this claim.',
    }).exactOptional(),
    claimDate: z
      .string()
      .meta({
        description:
          'The date when the claim was made or entered public discourse. Corresponds to `ClaimReview.itemReviewed.datePublished`.',
      })
      .exactOptional(),
    claimFirstAppearance: z
      .string()
      .meta({
        description:
          'A link to a work in which this claim first appears. Corresponds to `ClaimReview.itemReviewed[@type=Claim].firstAppearance.url`.',
      })
      .exactOptional(),
    claimLocation: z
      .string()
      .meta({
        description:
          'The location where this claim was made. Corresponds to `ClaimReview.itemReviewed.name`.',
      })
      .exactOptional(),
    claimReviewed: z
      .string()
      .meta({
        description:
          'A short summary of the claim being evaluated. Corresponds to `ClaimReview.claimReviewed`.',
      })
      .exactOptional(),
    rating: GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema.meta({
      description: 'Info about the rating of this claim review.',
    }).exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'This field is optional, and will default to the page URL. We provide this field to allow you the override the default value, but the only permitted override is the page URL plus an optional anchor link ("page jump"). Corresponds to `ClaimReview.url`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Fields for an individual `ClaimReview` element. Except for sub-messages that group fields together, each of these fields correspond those in https://schema.org/ClaimReview. We list the precise mapping for each field.',
  })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkup = z.infer<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema = z
  .object({
    claimReviewAuthor: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema.meta({
      description:
        'Info about the author of this claim review. Similar to the above, semantically these are page-level fields, and each `ClaimReview` on this page will contain the same values.',
    }).exactOptional(),
    claimReviewMarkups: z
      .array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema)
      .meta({
        description:
          'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of this `ClaimReview` markup page resource, in the form of `pages/{page_id}`. Except for update requests, this field is output-only and should not be set by the user.',
      })
      .exactOptional(),
    pageUrl: z
      .string()
      .meta({
        description:
          'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
      })
      .exactOptional(),
    publishDate: z
      .string()
      .meta({
        description:
          'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
      })
      .exactOptional(),
    versionId: z
      .string()
      .meta({
        description:
          'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Holds one or more instances of `ClaimReview` markup for a webpage.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage = z.infer<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema = z
  .object({
    claims: z
      .array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema)
      .meta({ description: 'The list of claims and all of their associated information.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response from searching fact-checked claims.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponse = z.infer<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema = z
  .object({
    claimReviewMarkupPages: z
      .array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema)
      .meta({ description: 'The result list of pages of `ClaimReview` markup.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response from listing `ClaimReview` markup.' })

export type GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponse = z.infer<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    maxAgeDays: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
    reviewPublisherSiteFilter: z.string().exactOptional(),
  }),
  response: GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema,
})

export const getV1alpha1PagesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    organization: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    url: z.string().exactOptional(),
  }),
  response: GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema,
})

export const postV1alpha1PagesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  response: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
})

export const getV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
})

export const putV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  response: GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})
