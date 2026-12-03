import { t } from 'elysia'

export const GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'The name of this publisher. For instance, "Awesome Fact Checks".' }),
    ),
    site: t.Optional(
      t.String({
        description:
          'Host-level site name, without the protocol or "www" prefix. For instance, "awesomefactchecks.com". This value of this field is based purely on the claim review URL.',
      }),
    ),
  },
  { description: 'Information about the publisher.' },
)

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description: 'The language this review was written in. For instance, "en" or "de".',
      }),
    ),
    publisher: t.Optional(GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema),
    reviewDate: t.Optional(t.String({ description: 'The date the claim was reviewed.' })),
    textualRating: t.Optional(
      t.String({ description: 'Textual rating. For instance, "Mostly false".' }),
    ),
    title: t.Optional(
      t.String({ description: 'The title of this claim review, if it can be determined.' }),
    ),
    url: t.Optional(t.String({ description: 'The URL of this claim review.' })),
  },
  { description: 'Information about a claim review.' },
)

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema = t.Object(
  {
    claimDate: t.Optional(t.String({ description: 'The date that the claim was made.' })),
    claimReview: t.Optional(
      t.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema, {
        description: 'One or more reviews of this claim (namely, a fact-checking article).',
      }),
    ),
    claimant: t.Optional(
      t.String({
        description: 'A person or organization stating the claim. For instance, "John Doe".',
      }),
    ),
    text: t.Optional(
      t.String({
        description: 'The claim text. For instance, "Crime has doubled in the last 2 years."',
      }),
    ),
  },
  { description: 'Information about the claim.' },
)

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema = t.Object(
  {
    imageUrl: t.Optional(
      t.String({ description: 'Corresponds to `ClaimReview.itemReviewed.author.image`.' }),
    ),
    jobTitle: t.Optional(
      t.String({ description: 'Corresponds to `ClaimReview.itemReviewed.author.jobTitle`.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'A person or organization stating the claim. For instance, "John Doe". Corresponds to `ClaimReview.itemReviewed.author.name`.',
      }),
    ),
    sameAs: t.Optional(
      t.String({ description: 'Corresponds to `ClaimReview.itemReviewed.author.sameAs`.' }),
    ),
  },
  { description: 'Information about the claim author.' },
)

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema = t.Object(
  {
    bestRating: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'For numeric ratings, the best value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.bestRating`.',
      }),
    ),
    imageUrl: t.Optional(
      t.String({ description: 'Corresponds to `ClaimReview.reviewRating.image`.' }),
    ),
    ratingExplanation: t.Optional(
      t.String({ description: 'Corresponds to `ClaimReview.reviewRating.ratingExplanation`.' }),
    ),
    ratingValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A numeric rating of this claim, in the range worstRating — bestRating inclusive. Corresponds to `ClaimReview.reviewRating.ratingValue`.',
      }),
    ),
    textualRating: t.Optional(
      t.String({
        description:
          'The truthfulness rating as a human-readible short word or phrase. Corresponds to `ClaimReview.reviewRating.alternateName`.',
      }),
    ),
    worstRating: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'For numeric ratings, the worst value possible in the scale from worst to best. Corresponds to `ClaimReview.reviewRating.worstRating`.',
      }),
    ),
  },
  { description: 'Information about the claim rating.' },
)

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema = t.Object(
  {
    imageUrl: t.Optional(t.String({ description: 'Corresponds to `ClaimReview.author.image`.' })),
    name: t.Optional(
      t.String({
        description:
          'Name of the organization that is publishing the fact check. Corresponds to `ClaimReview.author.name`.',
      }),
    ),
  },
  { description: 'Information about the claim review author.' },
)

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema = t.Object(
  {
    claimAppearances: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of links to works in which this claim appears, aside from the one specified in `claim_first_appearance`. Corresponds to `ClaimReview.itemReviewed[@type=Claim].appearance.url`.',
      }),
    ),
    claimAuthor: t.Optional(GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema),
    claimDate: t.Optional(
      t.String({
        description:
          'The date when the claim was made or entered public discourse. Corresponds to `ClaimReview.itemReviewed.datePublished`.',
      }),
    ),
    claimFirstAppearance: t.Optional(
      t.String({
        description:
          'A link to a work in which this claim first appears. Corresponds to `ClaimReview.itemReviewed[@type=Claim].firstAppearance.url`.',
      }),
    ),
    claimLocation: t.Optional(
      t.String({
        description:
          'The location where this claim was made. Corresponds to `ClaimReview.itemReviewed.name`.',
      }),
    ),
    claimReviewed: t.Optional(
      t.String({
        description:
          'A short summary of the claim being evaluated. Corresponds to `ClaimReview.claimReviewed`.',
      }),
    ),
    rating: t.Optional(GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema),
    url: t.Optional(
      t.String({
        description:
          'This field is optional, and will default to the page URL. We provide this field to allow you the override the default value, but the only permitted override is the page URL plus an optional anchor link ("page jump"). Corresponds to `ClaimReview.url`',
      }),
    ),
  },
  {
    description:
      'Fields for an individual `ClaimReview` element. Except for sub-messages that group fields together, each of these fields correspond those in https://schema.org/ClaimReview. We list the precise mapping for each field.',
  },
)

export const GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema = t.Object(
  {
    claimReviewAuthor: t.Optional(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema),
    claimReviewMarkups: t.Optional(
      t.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema, {
        description:
          'A list of individual claim reviews for this page. Each item in the list corresponds to one `ClaimReview` element.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of this `ClaimReview` markup page resource, in the form of `pages/{page_id}`. Except for update requests, this field is output-only and should not be set by the user.',
      }),
    ),
    pageUrl: t.Optional(
      t.String({
        description:
          'The URL of the page associated with this `ClaimReview` markup. While every individual `ClaimReview` has its own URL field, semantically this is a page-level field, and each `ClaimReview` on this page will use this value unless individually overridden. Corresponds to `ClaimReview.url`',
      }),
    ),
    publishDate: t.Optional(
      t.String({
        description:
          'The date when the fact check was published. Similar to the URL, semantically this is a page-level field, and each `ClaimReview` on this page will contain the same value. Corresponds to `ClaimReview.datePublished`',
      }),
    ),
    versionId: t.Optional(
      t.String({
        description:
          'The version ID for this markup. Except for update requests, this field is output-only and should not be set by the user.',
      }),
    ),
  },
  { description: 'Holds one or more instances of `ClaimReview` markup for a webpage.' },
)

export const GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema =
  t.Object(
    {
      claims: t.Optional(
        t.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema, {
          description: 'The list of claims and all of their associated information.',
        }),
      ),
      nextPageToken: t.Optional(
        t.String({
          description:
            'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
        }),
      ),
    },
    { description: 'Response from searching fact-checked claims.' },
  )

export const GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema =
  t.Object(
    {
      claimReviewMarkupPages: t.Optional(
        t.Array(GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema, {
          description: 'The result list of pages of `ClaimReview` markup.',
        }),
      ),
      nextPageToken: t.Optional(
        t.String({
          description:
            'The next pagination token in the Search response. It should be used as the `page_token` for the following request. An empty value means no more results.',
        }),
      ),
    },
    { description: 'Response from listing `ClaimReview` markup.' },
  )

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
