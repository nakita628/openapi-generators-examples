import { Elysia, t } from 'elysia'
import {
  AiDisclosureItemSchema,
  AiDisclosuresSchema,
  BoardSchema,
  BoardBaseSchema,
  BoardCreateSchema,
  BoardMediaSchema,
  BoardOwnerSchema,
  BoardPrivacySchema,
  BoardSectionSchema,
  BoardSectionCreateSchema,
  BoardSectionUpdateWithRequiredBodySchema,
  BoardUpdatePrivacySchema,
  BoardWithUpdatePrivacySchema,
  BoardWithUpdatePrivacyUpdateSchema,
  CreativeTypeSchema,
  ImageDetailsSchema,
  ImageMetadataSchema,
  ImageSizeSchema,
  PinBaseSchema,
  PinMediaSchema,
  PinMediaMetadataSchema,
  PinMediaWithImageSchema,
  PinMediaWithImageAndVideoSchema,
  PinMediaWithImagesSchema,
  PinMediaWithVideoSchema,
  PinMediaWithVideosSchema,
  PinReadSchema,
  PinterestLibErrorSchema,
  VideoMetadataWithItemTypeSchema,
} from '../../components/schemas'
import { BoardsModel } from './model'

export const boards = new Elysia()
  .model({
    AiDisclosureItem: AiDisclosureItemSchema,
    AiDisclosures: AiDisclosuresSchema,
    Board: BoardSchema,
    BoardBase: BoardBaseSchema,
    BoardCreate: BoardCreateSchema,
    BoardMedia: BoardMediaSchema,
    BoardOwner: BoardOwnerSchema,
    BoardPrivacy: BoardPrivacySchema,
    BoardSection: BoardSectionSchema,
    BoardSectionCreate: BoardSectionCreateSchema,
    BoardSectionUpdateWithRequiredBody: BoardSectionUpdateWithRequiredBodySchema,
    BoardUpdatePrivacy: BoardUpdatePrivacySchema,
    BoardWithUpdatePrivacy: BoardWithUpdatePrivacySchema,
    BoardWithUpdatePrivacyUpdate: BoardWithUpdatePrivacyUpdateSchema,
    CreativeType: CreativeTypeSchema,
    ImageDetails: ImageDetailsSchema,
    ImageMetadata: ImageMetadataSchema,
    ImageSize: ImageSizeSchema,
    PinBase: PinBaseSchema,
    PinMedia: PinMediaSchema,
    PinMediaMetadata: PinMediaMetadataSchema,
    PinMediaWithImage: PinMediaWithImageSchema,
    PinMediaWithImageAndVideo: PinMediaWithImageAndVideoSchema,
    PinMediaWithImages: PinMediaWithImagesSchema,
    PinMediaWithVideo: PinMediaWithVideoSchema,
    PinMediaWithVideos: PinMediaWithVideosSchema,
    PinRead: PinReadSchema,
    PinterestLibError: PinterestLibErrorSchema,
    VideoMetadataWithItemType: VideoMetadataWithItemTypeSchema,
  })
  .get('/boards', ({ query }) => { throw new Error('Not implemented') }, {
    query: BoardsModel.boardsListQuery,
    response: {
      200: BoardsModel.boardsListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'List boards',
      description:
        'Get a list of the boards owned by the "operation user_account" + group boards where this account is a collaborator\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\nOptional: Specify a privacy type (public, protected, or secret) to indicate which boards to return.\n* If no privacy is specified, all boards that can be returned (based on the scopes of the token and ad_account role if applicable) will be returned.',
      operationId: 'boards/list',
      security: [{ pinterest_oauth2: ['boards:read'] }, { client_credentials: ['boards:read'] }],
    },
  })
  .post('/boards', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BoardsModel.boardsCreateQuery,
    body: 'BoardCreate',
    response: {
      200: 'Board',
      201: 'Board',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'Create board',
      description:
        'Create a board owned by the "operation user_account".\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      operationId: 'boards/create',
      security: [
        { pinterest_oauth2: ['boards:read', 'boards:write'] },
        { client_credentials: ['boards:read', 'boards:write'] },
      ],
    },
  })
  .get('/boards/:board_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardsGetParams,
    query: BoardsModel.boardsGetQuery,
    response: {
      200: 'Board',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'Get board',
      description:
        'Get a board owned by the operation user_account - or a group board that has been shared with this account.\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      operationId: 'boards/get',
      security: [{ pinterest_oauth2: ['boards:read'] }, { client_credentials: ['boards:read'] }],
    },
  })
  .delete('/boards/:board_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardsDeleteParams,
    query: BoardsModel.boardsDeleteQuery,
    response: {
      200: 'Board',
      204: t.Void(),
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'Delete board',
      description:
        'Delete a board owned by the "operation user_account".\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      operationId: 'boards/delete',
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write'] }],
    },
  })
  .patch('/boards/:board_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardsUpdateParams,
    query: BoardsModel.boardsUpdateQuery,
    body: 'BoardWithUpdatePrivacyUpdate',
    response: {
      200: 'BoardWithUpdatePrivacy',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'Update board',
      description:
        'Update a board owned by the "operating user_account".\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      operationId: 'boards/update',
      security: [
        { pinterest_oauth2: ['boards:read', 'boards:write'] },
        { client_credentials: ['boards:read', 'boards:write'] },
      ],
    },
  })
  .get('/boards/:board_id/pins', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardsListPinsParams,
    query: BoardsModel.boardsListPinsQuery,
    response: {
      200: BoardsModel.boardsListPinsResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'List Pins on board',
      description:
        'Get a list of the Pins on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\n- Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      operationId: 'boards/list_pins',
      security: [
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
    },
  })
  .get('/boards/:board_id/sections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardSectionsListParams,
    query: BoardsModel.boardSectionsListQuery,
    response: {
      200: BoardsModel.boardSectionsListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'List board sections',
      description:
        'Get a list of all board sections from a board owned by the "operation user_account" - or a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      operationId: 'board_sections/list',
      security: [{ pinterest_oauth2: ['boards:read'] }, { client_credentials: ['boards:read'] }],
    },
  })
  .post('/boards/:board_id/sections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardSectionsCreateParams,
    query: BoardsModel.boardSectionsCreateQuery,
    body: 'BoardSectionCreate',
    response: {
      200: 'BoardSection',
      201: 'BoardSection',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'Create board section',
      description:
        'Create a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      operationId: 'board_sections/create',
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write'] }],
    },
  })
  .delete('/boards/:board_id/sections/:section_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardSectionsDeleteParams,
    query: BoardsModel.boardSectionsDeleteQuery,
    response: {
      200: 'BoardSection',
      204: t.Void(),
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'Delete board section',
      description:
        'Delete a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      operationId: 'board_sections/delete',
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write'] }],
    },
  })
  .patch('/boards/:board_id/sections/:section_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardSectionsUpdateParams,
    query: BoardsModel.boardSectionsUpdateQuery,
    body: 'BoardSectionUpdateWithRequiredBody',
    response: {
      200: 'BoardSection',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'Update board section',
      description:
        'Update a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      operationId: 'board_sections/update',
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write'] }],
    },
  })
  .get('/boards/:board_id/sections/:section_id/pins', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardSectionsListPinsParams,
    query: BoardsModel.boardSectionsListPinsQuery,
    response: {
      200: BoardsModel.boardSectionsListPinsResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['boards'],
      summary: 'List Pins on board section',
      description:
        'Get a list of the Pins on a board section of a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      operationId: 'board_sections/list_pins',
      security: [
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
    },
  })
