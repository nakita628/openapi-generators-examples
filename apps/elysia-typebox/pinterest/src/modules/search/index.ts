import { Elysia } from 'elysia'
import {
  AiDisclosureItemSchema,
  AiDisclosuresSchema,
  BoardSchema,
  BoardBaseSchema,
  BoardMediaSchema,
  BoardOwnerSchema,
  BoardPrivacySchema,
  CreativeTypeSchema,
  ImageDetailsSchema,
  ImageMetadataSchema,
  ImageSizeSchema,
  PinSchema,
  PinBaseSchema,
  PinMediaSchema,
  PinMediaMetadataSchema,
  PinMediaWithImageSchema,
  PinMediaWithImageAndVideoSchema,
  PinMediaWithImagesSchema,
  PinMediaWithVideoSchema,
  PinMediaWithVideosSchema,
  PinterestLibErrorSchema,
  SummaryPinSchema,
  VideoMetadataWithItemTypeSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    AiDisclosureItem: AiDisclosureItemSchema,
    AiDisclosures: AiDisclosuresSchema,
    Board: BoardSchema,
    BoardBase: BoardBaseSchema,
    BoardMedia: BoardMediaSchema,
    BoardOwner: BoardOwnerSchema,
    BoardPrivacy: BoardPrivacySchema,
    CreativeType: CreativeTypeSchema,
    ImageDetails: ImageDetailsSchema,
    ImageMetadata: ImageMetadataSchema,
    ImageSize: ImageSizeSchema,
    Pin: PinSchema,
    PinBase: PinBaseSchema,
    PinMedia: PinMediaSchema,
    PinMediaMetadata: PinMediaMetadataSchema,
    PinMediaWithImage: PinMediaWithImageSchema,
    PinMediaWithImageAndVideo: PinMediaWithImageAndVideoSchema,
    PinMediaWithImages: PinMediaWithImagesSchema,
    PinMediaWithVideo: PinMediaWithVideoSchema,
    PinMediaWithVideos: PinMediaWithVideosSchema,
    PinterestLibError: PinterestLibErrorSchema,
    SummaryPin: SummaryPinSchema,
    VideoMetadataWithItemType: VideoMetadataWithItemTypeSchema,
  })
  .get('/search/boards', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchUserBoardsGetQuery,
    response: {
      200: SearchModel.searchUserBoardsGetResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['search'],
      summary: "Search user's boards",
      description:
        'Search for boards for the "operation user_account". This includes boards of all board types.\n- By default, the "operation user_account" is the token user_account.\n\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access](/docs/getting-started/using-business-access/) for more information.',
      operationId: 'search_user_boards/get',
      security: [
        { pinterest_oauth2: ['boards:read', 'boards:read_secret'] },
        { client_credentials: ['boards:read', 'boards:read_secret'] },
      ],
    },
  })
  .get('/search/partner/pins', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.search_partner_pinsQuery,
    response: {
      200: SearchModel.search_partner_pinsResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['search'],
      summary: 'Search pins by a given search term',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet the top 10 Pins by a given search term.',
      operationId: 'search_partner_pins',
      security: [{ pinterest_oauth2: ['boards:read', 'pins:read'] }],
    },
  })
  .get('/search/pins', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.searchUserPinsListQuery,
    response: {
      200: SearchModel.searchUserPinsListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['search'],
      summary: "Search user's Pins",
      description:
        'Search for pins for the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nIf using Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account". See [Understanding Business Access](/docs/getting-started/using-business-access/) for more information.',
      operationId: 'search_user_pins/list',
      security: [
        {
          pinterest_oauth2: ['boards:read', 'boards:read_secret', 'pins:read', 'pins:read_secret'],
        },
      ],
    },
  })
