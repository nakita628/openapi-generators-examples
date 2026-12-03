import { Elysia } from 'elysia'
import {
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema,
  GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema,
  GoogleProtobufEmptySchema,
} from '../../components/schemas'
import { V1alpha1Model } from './model'

export const v1alpha1 = new Elysia()
  .model({
    GoogleFactcheckingFactchecktoolsV1alpha1Claim:
      GoogleFactcheckingFactchecktoolsV1alpha1ClaimSchema,
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthor:
      GoogleFactcheckingFactchecktoolsV1alpha1ClaimAuthorSchema,
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimRating:
      GoogleFactcheckingFactchecktoolsV1alpha1ClaimRatingSchema,
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimReview:
      GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewSchema,
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthor:
      GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewAuthorSchema,
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkup:
      GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupSchema,
    GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage:
      GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPageSchema,
    GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponse:
      GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponseSchema,
    GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponse:
      GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponseSchema,
    GoogleFactcheckingFactchecktoolsV1alpha1Publisher:
      GoogleFactcheckingFactchecktoolsV1alpha1PublisherSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
  })
  .get('/v1alpha1/claims:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.factchecktoolsClaimsSearchQuery,
    response: { 200: 'GoogleFactcheckingFactchecktoolsV1alpha1FactCheckedClaimSearchResponse' },
    detail: {
      tags: ['claims'],
      description: 'Search through fact-checked claims.',
      operationId: 'factchecktools.claims.search',
    },
  })
  .get('/v1alpha1/pages', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.factchecktoolsPagesListQuery,
    response: { 200: 'GoogleFactcheckingFactchecktoolsV1alpha1ListClaimReviewMarkupPagesResponse' },
    detail: {
      tags: ['pages'],
      description: 'List the `ClaimReview` markup pages for a specific URL or for an organization.',
      operationId: 'factchecktools.pages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .post('/v1alpha1/pages', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1alpha1Model.factchecktoolsPagesCreateQuery,
    body: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage',
    response: { 200: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage' },
    detail: {
      tags: ['pages'],
      description: 'Create `ClaimReview` markup on a page.',
      operationId: 'factchecktools.pages.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .get('/v1alpha1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.factchecktoolsPagesGetParams,
    query: V1alpha1Model.factchecktoolsPagesGetQuery,
    response: { 200: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage' },
    detail: {
      tags: ['pages'],
      description: 'Get all `ClaimReview` markup on a page.',
      operationId: 'factchecktools.pages.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .put('/v1alpha1/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.factchecktoolsPagesUpdateParams,
    query: V1alpha1Model.factchecktoolsPagesUpdateQuery,
    body: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage',
    response: { 200: 'GoogleFactcheckingFactchecktoolsV1alpha1ClaimReviewMarkupPage' },
    detail: {
      tags: ['pages'],
      description:
        'Update for all `ClaimReview` markup on a page Note that this is a full update. To retain the existing `ClaimReview` markup on a page, first perform a Get operation, then modify the returned markup, and finally call Update with the entire `ClaimReview` markup as the body.',
      operationId: 'factchecktools.pages.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
  .delete('/v1alpha1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.factchecktoolsPagesDeleteParams,
    query: V1alpha1Model.factchecktoolsPagesDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['pages'],
      description: 'Delete all `ClaimReview` markup on a page.',
      operationId: 'factchecktools.pages.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userinfo.email'],
          Oauth2c: ['https://www.googleapis.com/auth/userinfo.email'],
        },
      ],
    },
  })
