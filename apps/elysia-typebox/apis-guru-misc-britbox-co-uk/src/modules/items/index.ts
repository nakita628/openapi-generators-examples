import { Elysia } from 'elysia'
import {
  ClassificationSummarySchema,
  ContinueWatchingListDataSchema,
  ContinueWatchingListDataExpansionSchema,
  CreditSchema,
  ExclusionRuleSchema,
  ItemCustomMetadataSchema,
  ItemDetailSchema,
  ItemListSchema,
  ItemSummarySchema,
  ListDataSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
  OfferSchema,
  OfferRightsSchema,
  PaginationSchema,
  PaginationAuthSchema,
  PaginationOptionsSchema,
  PersonSchema,
  ServiceErrorSchema,
  ThemeSchema,
  ThemeColorSchema,
} from '../../components/schemas'
import { ItemsModel } from './model'

export const items = new Elysia()
  .model({
    ClassificationSummary: ClassificationSummarySchema,
    ContinueWatchingListData: ContinueWatchingListDataSchema,
    ContinueWatchingListDataExpansion: ContinueWatchingListDataExpansionSchema,
    Credit: CreditSchema,
    ExclusionRule: ExclusionRuleSchema,
    ItemCustomMetadata: ItemCustomMetadataSchema,
    ItemDetail: ItemDetailSchema,
    ItemList: ItemListSchema,
    ItemSummary: ItemSummarySchema,
    ListData: ListDataSchema,
    MediaFile: MediaFileSchema,
    NextPlaybackItem: NextPlaybackItemSchema,
    Offer: OfferSchema,
    OfferRights: OfferRightsSchema,
    Pagination: PaginationSchema,
    PaginationAuth: PaginationAuthSchema,
    PaginationOptions: PaginationOptionsSchema,
    Person: PersonSchema,
    ServiceError: ServiceErrorSchema,
    Theme: ThemeSchema,
    ThemeColor: ThemeColorSchema,
  })
  .get('/items/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.getItemParams,
    query: ItemsModel.getItemQuery,
    response: {
      200: 'ItemDetail',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description: 'Returns the details of an item with the specified id.',
      operationId: 'getItem',
    },
  })
  .get('/items/:itemId/children', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.getItemChildrenListParams,
    query: ItemsModel.getItemChildrenListQuery,
    response: {
      200: 'ItemList',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description:
        'Returns the List of child summary items under an item.\n\nIf the item is a Season then the children will be episodes and ordered by episode number.\n\nIf the item is a Show then the children will be Seasons and ordered by season number.\n\nReturns 404 if no children found.\n',
      operationId: 'getItemChildrenList',
    },
  })
  .get('/items/:itemId/related', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.getItemRelatedListParams,
    query: ItemsModel.getItemRelatedListQuery,
    response: {
      200: 'ItemList',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description:
        'Returns the list of items related to the parent item.\n\nNote for now, due to the size of the list being unknown, only a single page will be returned.\n',
      operationId: 'getItemRelatedList',
    },
  })
  .get('/items/:itemId/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.getPublicItemMediaFilesParams,
    query: ItemsModel.getPublicItemMediaFilesQuery,
    response: {
      200: ItemsModel.getPublicItemMediaFilesResponse200,
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description:
        'Get the free / public video files associated with an item given maximum resolution,\ndevice type and one or more delivery types.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n',
      operationId: 'getPublicItemMediaFiles',
    },
  })
  .get('/items/:itemId/next', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.getAnonNextPlaybackItemParams,
    query: ItemsModel.getAnonNextPlaybackItemQuery,
    response: {
      200: 'NextPlaybackItem',
      400: 'ServiceError',
      404: 'ServiceError',
      415: 'ServiceError',
      500: 'ServiceError',
      default: 'ServiceError',
    },
    detail: {
      tags: ['content'],
      description:
        'Identical to GET /account/profile/items/{itemId}/next route but for users\nthat are not logged in i.e. this endpoint does not require authorisation\n',
      operationId: 'getAnonNextPlaybackItem',
    },
  })
