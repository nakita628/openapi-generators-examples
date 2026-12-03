import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  BaseCollectionSchema,
  CollectionAddEditSchema,
  CollectionDescriptionSchema,
  CollectionElementSchema,
  CollectionElementDescriptionSchema,
  CollectionElementIdSchema,
  CollectionElementListSchema,
  CollectionFullSchema,
  CollectionFullNoElementsSchema,
  CollectionIdSchema,
  CollectionTypeSchema,
  DistributionLevelIdSchema,
  EventOrganisationSchema,
  ModelIdSchema,
  NotFoundApiErrorSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  SharingGroupIdSchema,
  SharingGroupIntIdSchema,
  SharingGroupUuidIdSchema,
  UUIDSchema,
  UnauthorizedApiErrorSchema,
  UserIdSchema,
} from '../../components/schemas'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    BaseCollection: BaseCollectionSchema,
    CollectionAddEdit: CollectionAddEditSchema,
    CollectionDescription: CollectionDescriptionSchema,
    CollectionElement: CollectionElementSchema,
    CollectionElementDescription: CollectionElementDescriptionSchema,
    CollectionElementId: CollectionElementIdSchema,
    CollectionElementList: CollectionElementListSchema,
    CollectionFull: CollectionFullSchema,
    CollectionFullNoElements: CollectionFullNoElementsSchema,
    CollectionId: CollectionIdSchema,
    CollectionType: CollectionTypeSchema,
    DistributionLevelId: DistributionLevelIdSchema,
    EventOrganisation: EventOrganisationSchema,
    ModelId: ModelIdSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    OrganisationId: OrganisationIdSchema,
    OrganisationName: OrganisationNameSchema,
    SharingGroupId: SharingGroupIdSchema,
    SharingGroupIntId: SharingGroupIntIdSchema,
    SharingGroupUuidId: SharingGroupUuidIdSchema,
    UUID: UUIDSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
    UserId: UserIdSchema,
  })
  .post('/collections/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.addCollectionBody,
    response: {
      200: CollectionsModel.addCollectionResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Collections'], summary: 'Add a collection', operationId: 'addCollection' },
  })
  .post('/collections/edit/:collectionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.editCollectionParams,
    body: 'BaseCollection',
    response: {
      200: CollectionsModel.editCollectionResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Collections'], summary: 'Edit a collection', operationId: 'editCollection' },
  })
  .delete('/collections/delete/:collectionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.deleteCollectionParams,
    response: {
      200: CollectionsModel.deleteCollectionResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Collections'],
      summary: 'Delete a collection',
      operationId: 'deleteCollection',
    },
  })
  .get('/collections/view/:collectionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.getCollectionByIdParams,
    response: {
      200: CollectionsModel.getCollectionByIdResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Collections'],
      summary: 'View a collection by ID',
      operationId: 'getCollectionById',
    },
  })
  .post('/collections/index/:filter', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.getCollectionsParams,
    body: CollectionsModel.getCollectionsBody,
    response: {
      200: CollectionsModel.getCollectionsResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Collections'],
      summary: 'Get a list of collections with optional filtering',
      operationId: 'getCollections',
    },
  })
