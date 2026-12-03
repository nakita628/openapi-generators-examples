import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of this publisher. For instance, "Awesome Fact Checks".',
      }),
    ),
    site: Type.Optional(
      Type.String({
        description:
          'Host-level site name, without the protocol or "www" prefix. For instance, "awesomefactchecks.com". This value of this field is based purely on the claim review URL.',
      }),
    ),
  },
  {
    ref: 'GoogleFactcheckingFactchecktoolsV1alpha1Publisher',
    description: 'Information about the publisher.',
  },
)

export type GoogleFactcheckingFactchecktoolsV1alpha1Publisher = Static<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description: 'The language this review was written in. For instance, "en" or "de".',
      }),
    ),
    publisher: Type.Optional(GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema),
    reviewDate: Type.Optional(Type.String({ description: 'The date the claim was reviewed.' })),
    textualRating: Type.Optional(
      Type.String({ description: 'Textual rating. For instance, "Mostly false".' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of this claim review, if it can be determined.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL of this claim review.' })),
  },
  {
    ref: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimReview',
    description: 'Information about a claim review.',
  },
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReview = Static<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema = Type.Object(
  {
    claimDate: Type.Optional(Type.String({ description: 'The date that the claim was made.' })),
    claimReview: Type.Optional(
      Type.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema, {
        description: 'One or more reviews of this claim (namely, a fact-checking article).',
      }),
    ),
    claimant: Type.Optional(
      Type.String({
        description: 'A person or organization stating the claim. For instance, "John Doe".',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'The claim text. For instance, "Crime has doubled in the last 2 years."',
      }),
    ),
  },
  {
    ref: 'GoogleFactcheckingFactchecktoolsV1alpha1Claim',
    description: 'Information about the claim.',
  },
)

export type GoogleFactcheckingFactchecktoolsV1alpha1Claim = Static<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema = Type.Object(
  {
    imageUrl: Type.Optional(
      Type.String({ description: 'Corresponds to `ClaimReview.itemReviewed.author.image`.' }),
    ),
    jobTitle: Type.Optional(
      Type.String({ description: 'Corresponds to `ClaimReview.itemReviewed.author.jobTitle`.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A person or organization stating the claim. For instance, "John Doe". Corresponds to `ClaimReview.itemReviewed.author.name`.',
      }),
    ),
    sameAs: Type.Optional(
      Type.String({ description: 'Corresponds to `ClaimReview.itemReviewed.author.sameAs`.' }),
    ),
  },
  {
    ref: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthor',
    description: 'Information about the claim author.',
  },
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthor = Static<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema = Type.Object(
  {
    bestRating: Type.Optional(
      Type.Integer({
        description:
          'For numeric ratings, the best value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.bestRating`.',
      }),
    ),
    imageUrl: Type.Optional(
      Type.String({ description: 'Corresponds to `ClaimReview.reviewRating.image`.' }),
    ),
    ratingExplanation: Type.Optional(
      Type.String({ description: 'Corresponds to `ClaimReview.reviewRating.ratingExplanation`.' }),
    ),
    ratingValue: Type.Optional(
      Type.Integer({
        description:
          'A numeric rating of this claim, in the range worstRating — bestRating inclusive. Corresponds to `ClaimReview.reviewRating.ratingValue`.',
      }),
    ),
    textualRating: Type.Optional(
      Type.String({
        description:
          'The truthfulness rating as a human-readible short word or phrase. Corresponds to `ClaimReview.reviewRating.alternateName`.',
      }),
    ),
    worstRating: Type.Optional(
      Type.Integer({
        description:
          'For numeric ratings, the worst value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.worstRating`.',
      }),
    ),
  },
  {
    ref: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimRating',
    description: 'Information about the claim rating.',
  },
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimRating = Static<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema = Type.Object(
  {
    imageUrl: Type.Optional(
      Type.String({ description: 'Corresponds to `ClaimReview.author.image`.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the organization that is publishing the fact check. Corresponds to `ClaimReview.author.name`.',
      }),
    ),
  },
  {
    ref: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthor',
    description: 'Information about the claim review author.',
  },
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthor = Static<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema = Type.Object(
  {
    claimAppearances: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of links to works in which this claim appears, aside from the one specified in `claim_first_appearance`. Corresponds to `ClaimReview.itemReviewed[@type=Claim].appearance.url`.',
      }),
    ),
    claimAuthor: Type.Optional(GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema),
    claimDate: Type.Optional(
      Type.String({
        description:
          'The date when the claim was made or entered public discourse. Corresponds to `ClaimReview.itemReviewed.datePublished`.',
      }),
    ),
    claimFirstAppearance: Type.Optional(
      Type.String({
        description:
          'A link to a work in which this claim first appears. Corresponds to `ClaimReview.itemReviewed[@type=Claim].firstAppearance.url`.',
      }),
    ),
    claimLocation: Type.Optional(
      Type.String({
        description:
          'The location where this claim was made. Corresponds to `ClaimReview.itemReviewed.name`.',
      }),
    ),
    claimReviewed: Type.Optional(
      Type.String({
        description:
          'A short summary of the claim being evaluated. Corresponds to `ClaimReview.claimReviewed`.',
      }),
    ),
    rating: Type.Optional(GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema),
    url: Type.Optional(
      Type.String({
        description:
          'This field is optional, and will default to the page URL. We provide this field to allow you the override the default value, but the only permitted override is the page URL plus an optional anchor link ("page jump"). Corresponds to `ClaimReview.url`',
      }),
    ),
  },
  {
    ref: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkup',
    description:
      'Fields for an individual `ClaimReview` element. Except for sub-messages that group fields together, each of these fields correspond those in https://schema.org/ClaimReview. We list the precise mapping for each field.',
  },
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkup = Static<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema = Type.Object(
  {
    claimReviewAuthor: Type.Optional(
      GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema,
    ),
    claimReviewMarkups: Type.Optional(
      Type.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema, {
        description:
          'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of this `ClaimReview` markup page resource, in the form of `pages/{page_id}`. Except for update requests, this field is output-only and should not be set by the user.',
      }),
    ),
    pageUrl: Type.Optional(
      Type.String({
        description:
          'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
      }),
    ),
    publishDate: Type.Optional(
      Type.String({
        description:
          'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
      }),
    ),
    versionId: Type.Optional(
      Type.String({
        description:
          'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
      }),
    ),
  },
  {
    ref: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage',
    description: 'Holds one or more instances of `ClaimReview` markup for a webpage.',
  },
)

export type GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage = Static<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema =
  Type.Object(
    {
      claims: Type.Optional(
        Type.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema, {
          description: 'The list of claims and all of their associated information.',
        }),
      ),
      nextPageToken: Type.Optional(
        Type.String({
          description:
            'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
        }),
      ),
    },
    {
      ref: 'GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponse',
      description: 'Response from searching fact-checked claims.',
    },
  )

export type GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponse = Static<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema
>

export const GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema =
  Type.Object(
    {
      claimReviewMarkupPages: Type.Optional(
        Type.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema, {
          description: 'The result list of pages of `ClaimReview` markup.',
        }),
      ),
      nextPageToken: Type.Optional(
        Type.String({
          description:
            'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
        }),
      ),
    },
    {
      ref: 'GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponse',
      description: 'Response from listing `ClaimReview` markup.',
    },
  )

export type GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponse = Static<
  typeof GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
