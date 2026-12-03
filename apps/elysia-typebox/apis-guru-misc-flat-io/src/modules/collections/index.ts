import { Elysia, t } from 'elysia'
import {
  ClassRolesSchema,
  CollectionSchema,
  CollectionCreationSchema,
  CollectionModificationSchema,
  CollectionPrivacySchema,
  CollectionTypeSchema,
  FlatErrorResponseSchema,
  GroupSchema,
  OrganizationRolesSchema,
  ResourceCollaboratorSchema,
  ResourceRightsSchema,
  ScoreCommentsCountsSchema,
  ScoreCreationTypeSchema,
  ScoreDetailsSchema,
  ScoreLicenseSchema,
  ScoreLikesCountsSchema,
  ScorePlaysCountsSchema,
  ScorePrivacySchema,
  ScoreSummarySchema,
  ScoreViewsCountsSchema,
  UserBasicsSchema,
  UserPublicSchema,
  UserPublicSummarySchema,
} from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({
    ClassRoles: ClassRolesSchema,
    Collection: CollectionSchema,
    CollectionCreation: CollectionCreationSchema,
    CollectionModification: CollectionModificationSchema,
    CollectionPrivacy: CollectionPrivacySchema,
    CollectionType: CollectionTypeSchema,
    FlatErrorResponse: FlatErrorResponseSchema,
    Group: GroupSchema,
    OrganizationRoles: OrganizationRolesSchema,
    ResourceCollaborator: ResourceCollaboratorSchema,
    ResourceRights: ResourceRightsSchema,
    ScoreCommentsCounts: ScoreCommentsCountsSchema,
    ScoreCreationType: ScoreCreationTypeSchema,
    ScoreDetails: ScoreDetailsSchema,
    ScoreLicense: ScoreLicenseSchema,
    ScoreLikesCounts: ScoreLikesCountsSchema,
    ScorePlaysCounts: ScorePlaysCountsSchema,
    ScorePrivacy: ScorePrivacySchema,
    ScoreSummary: ScoreSummarySchema,
    ScoreViewsCounts: ScoreViewsCountsSchema,
    UserBasics: UserBasicsSchema,
    UserPublic: UserPublicSchema,
    UserPublicSummary: UserPublicSummarySchema,
  })
  .get('/collections', ({ query }) => { throw new Error('Not implemented') }, {
    query: CollectionsModel.listCollectionsQuery,
    response: { 200: CollectionsModel.listCollectionsResponse200, default: 'FlatErrorResponse' },
    detail: {
      tags: ['Collection'],
      summary: 'List the collections',
      description:
        "Use this method to list the user's collections contained in `parent` (by default in the `root` collection).\nIf no sort option is provided, the collections are sorted by `creationDate` `desc`.\n\nNote that this method will not include the `parent` collection in the listing.\nFor example, if you need the details of the `root` collection, you can use `GET /v2/collections/root`.\n",
      operationId: 'listCollections',
      security: [{ OAuth2: ['collections', 'collections.readonly'] }],
    },
  })
  .post('/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollectionCreation',
    response: { 200: 'Collection', 400: 'FlatErrorResponse', default: 'FlatErrorResponse' },
    detail: {
      tags: ['Collection'],
      summary: 'Create a new collection',
      description:
        'This method will create a new collection and add it to your `root` collection.\n',
      operationId: 'createCollection',
      security: [{ OAuth2: ['collections'] }],
    },
  })
  .get('/collections/:collection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.getCollectionParams,
    query: CollectionsModel.getCollectionQuery,
    response: {
      200: 'Collection',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Collection'],
      summary: 'Get collection details',
      operationId: 'getCollection',
      security: [{ OAuth2: ['collections', 'collections.readonly'] }],
    },
  })
  .put('/collections/:collection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.editCollectionParams,
    body: 'CollectionModification',
    response: {
      200: 'Collection',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Collection'],
      summary: "Update a collection's metadata",
      operationId: 'editCollection',
      security: [{ OAuth2: ['collections'] }],
    },
  })
  .delete('/collections/:collection', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.deleteCollectionParams,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Collection'],
      summary: 'Delete the collection',
      description:
        'This method will schedule the deletion of the collection. Until deleted, the collection will be available in the `trash`.\n',
      operationId: 'deleteCollection',
      security: [{ OAuth2: ['collections'] }],
    },
  })
  .get('/collections/:collection/scores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.listCollectionScoresParams,
    query: CollectionsModel.listCollectionScoresQuery,
    response: {
      200: CollectionsModel.listCollectionScoresResponse200,
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Collection'],
      summary: 'List the scores contained in a collection',
      description:
        'Use this method to list the scores contained in a collection.\nIf no sort option is provided, the scores are sorted by `modificationDate` `desc`.\n',
      operationId: 'listCollectionScores',
      security: [{ OAuth2: ['collections'] }],
    },
  })
  .put('/collections/:collection/scores/:score', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.addScoreToCollectionParams,
    query: CollectionsModel.addScoreToCollectionQuery,
    response: {
      200: 'ScoreDetails',
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Collection'],
      summary: 'Add a score to the collection',
      description:
        'This operation will add a score to a collection. The default behavior will make the score available across multiple collections.\nYou must have the capability `canAddScores` on the provided `collection` to perform the action.\n',
      operationId: 'addScoreToCollection',
      security: [{ OAuth2: ['collections', 'collections.add_scores'] }],
    },
  })
  .delete('/collections/:collection/scores/:score', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.deleteScoreFromCollectionParams,
    query: CollectionsModel.deleteScoreFromCollectionQuery,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Collection'],
      summary: 'Delete a score from the collection',
      description:
        'This method will delete a score from the collection. Unlike [`DELETE /scores/{score}`](#operation/deleteScore), this score will not remove the score from your account, but only from the collection.\nThis can be used to *move* a score from one collection to another, or simply remove a score from one collection when this one is contained in multiple collections.\n',
      operationId: 'deleteScoreFromCollection',
      security: [{ OAuth2: ['collections'] }],
    },
  })
  .post('/collections/:collection/untrash', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.untrashCollectionParams,
    response: {
      204: t.Void(),
      403: 'FlatErrorResponse',
      404: 'FlatErrorResponse',
      default: 'FlatErrorResponse',
    },
    detail: {
      tags: ['Collection'],
      summary: 'Untrash a collection',
      description:
        'This method will restore the collection by removing it from the `trash` and add it back to the `root` collection.\n',
      operationId: 'untrashCollection',
      security: [{ OAuth2: ['collections'] }],
    },
  })
