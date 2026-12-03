import { Elysia, t } from 'elysia'
import {
  AlbumResponseDtoSchema,
  AlbumUserResponseDtoSchema,
  AlbumUserRoleSchema,
  AssetIdErrorReasonSchema,
  AssetIdsDtoSchema,
  AssetIdsResponseDtoSchema,
  AssetOrderSchema,
  AssetResponseDtoSchema,
  AssetStackResponseDtoSchema,
  AssetTypeEnumSchema,
  AssetVisibilitySchema,
  ContributorCountResponseDtoSchema,
  ExifResponseDtoSchema,
  PeopleUserResponseDtoSchema,
  PersonOtherResponseDtoSchema,
  PersonResponseDtoSchema,
  PersonUserRoleSchema,
  SharedLinkCreateDtoSchema,
  SharedLinkEditDtoSchema,
  SharedLinkLoginDtoSchema,
  SharedLinkResponseDtoSchema,
  SharedLinkTypeSchema,
  TagResponseDtoSchema,
  UserAvatarColorSchema,
  UserResponseDtoSchema,
} from '../../components/schemas'
import { SharedLinksModel } from './model'

export const sharedLinks = new Elysia()
  .model({
    AlbumResponseDto: AlbumResponseDtoSchema,
    AlbumUserResponseDto: AlbumUserResponseDtoSchema,
    AlbumUserRole: AlbumUserRoleSchema,
    AssetIdErrorReason: AssetIdErrorReasonSchema,
    AssetIdsDto: AssetIdsDtoSchema,
    AssetIdsResponseDto: AssetIdsResponseDtoSchema,
    AssetOrder: AssetOrderSchema,
    AssetResponseDto: AssetResponseDtoSchema,
    AssetStackResponseDto: AssetStackResponseDtoSchema,
    AssetTypeEnum: AssetTypeEnumSchema,
    AssetVisibility: AssetVisibilitySchema,
    ContributorCountResponseDto: ContributorCountResponseDtoSchema,
    ExifResponseDto: ExifResponseDtoSchema,
    PeopleUserResponseDto: PeopleUserResponseDtoSchema,
    PersonOtherResponseDto: PersonOtherResponseDtoSchema,
    PersonResponseDto: PersonResponseDtoSchema,
    PersonUserRole: PersonUserRoleSchema,
    SharedLinkCreateDto: SharedLinkCreateDtoSchema,
    SharedLinkEditDto: SharedLinkEditDtoSchema,
    SharedLinkLoginDto: SharedLinkLoginDtoSchema,
    SharedLinkResponseDto: SharedLinkResponseDtoSchema,
    SharedLinkType: SharedLinkTypeSchema,
    TagResponseDto: TagResponseDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserResponseDto: UserResponseDtoSchema,
  })
  .get('/shared-links', ({ query }) => { throw new Error('Not implemented') }, {
    query: SharedLinksModel.getAllSharedLinksQuery,
    response: { 200: SharedLinksModel.getAllSharedLinksResponse200 },
    detail: {
      tags: ['Shared links'],
      summary: 'Retrieve all shared links',
      description: 'Retrieve a list of all shared links.',
      operationId: 'getAllSharedLinks',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/shared-links', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SharedLinkCreateDto',
    response: { 201: 'SharedLinkResponseDto' },
    detail: {
      tags: ['Shared links'],
      summary: 'Create a shared link',
      description: 'Create a new shared link.',
      operationId: 'createSharedLink',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/shared-links/login', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SharedLinksModel.sharedLinkLoginQuery,
    body: 'SharedLinkLoginDto',
    response: { 201: 'SharedLinkResponseDto' },
    detail: {
      tags: ['Shared links'],
      summary: 'Shared link login',
      description: 'Login to a password protected shared link',
      operationId: 'sharedLinkLogin',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/shared-links/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: SharedLinksModel.getMySharedLinkQuery,
    response: { 200: 'SharedLinkResponseDto' },
    detail: {
      tags: ['Shared links'],
      summary: 'Retrieve current shared link',
      description: 'Retrieve the current shared link associated with authentication method.',
      operationId: 'getMySharedLink',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/shared-links/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedLinksModel.getSharedLinkByIdParams,
    response: { 200: 'SharedLinkResponseDto' },
    detail: {
      tags: ['Shared links'],
      summary: 'Retrieve a shared link',
      description: 'Retrieve a specific shared link by its ID.',
      operationId: 'getSharedLinkById',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/shared-links/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharedLinksModel.removeSharedLinkParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Shared links'],
      summary: 'Delete a shared link',
      description: 'Delete a specific shared link by its ID.',
      operationId: 'removeSharedLink',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .patch('/shared-links/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SharedLinksModel.updateSharedLinkParams,
    body: 'SharedLinkEditDto',
    response: { 200: 'SharedLinkResponseDto' },
    detail: {
      tags: ['Shared links'],
      summary: 'Update a shared link',
      description: 'Update an existing shared link by its ID.',
      operationId: 'updateSharedLink',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/shared-links/:id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SharedLinksModel.addSharedLinkAssetsParams,
    body: 'AssetIdsDto',
    response: { 200: SharedLinksModel.addSharedLinkAssetsResponse200 },
    detail: {
      tags: ['Shared links'],
      summary: 'Add assets to a shared link',
      description:
        'Add assets to a specific shared link by its ID. This endpoint is only relevant for shared link of type individual.',
      operationId: 'addSharedLinkAssets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/shared-links/:id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SharedLinksModel.removeSharedLinkAssetsParams,
    body: 'AssetIdsDto',
    response: { 200: SharedLinksModel.removeSharedLinkAssetsResponse200 },
    detail: {
      tags: ['Shared links'],
      summary: 'Remove assets from a shared link',
      description:
        'Remove assets from a specific shared link by its ID. This endpoint is only relevant for shared link of type individual.',
      operationId: 'removeSharedLinkAssets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
