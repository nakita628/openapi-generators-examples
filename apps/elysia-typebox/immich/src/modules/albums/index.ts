import { Elysia, t } from 'elysia'
import {
  AddUsersDtoSchema,
  AlbumResponseDtoSchema,
  AlbumStatisticsResponseDtoSchema,
  AlbumUserAddDtoSchema,
  AlbumUserCreateDtoSchema,
  AlbumUserResponseDtoSchema,
  AlbumUserRoleSchema,
  AlbumsAddAssetsDtoSchema,
  AlbumsAddAssetsResponseDtoSchema,
  AssetOrderSchema,
  BulkIdErrorReasonSchema,
  BulkIdResponseDtoSchema,
  BulkIdsDtoSchema,
  ContributorCountResponseDtoSchema,
  CreateAlbumDtoSchema,
  MapMarkerResponseDtoSchema,
  UpdateAlbumDtoSchema,
  UpdateAlbumUserDtoSchema,
  UserAvatarColorSchema,
  UserResponseDtoSchema,
} from '../../components/schemas'
import { AlbumsModel } from './model'

export const albums = new Elysia()
  .model({
    AddUsersDto: AddUsersDtoSchema,
    AlbumResponseDto: AlbumResponseDtoSchema,
    AlbumStatisticsResponseDto: AlbumStatisticsResponseDtoSchema,
    AlbumUserAddDto: AlbumUserAddDtoSchema,
    AlbumUserCreateDto: AlbumUserCreateDtoSchema,
    AlbumUserResponseDto: AlbumUserResponseDtoSchema,
    AlbumUserRole: AlbumUserRoleSchema,
    AlbumsAddAssetsDto: AlbumsAddAssetsDtoSchema,
    AlbumsAddAssetsResponseDto: AlbumsAddAssetsResponseDtoSchema,
    AssetOrder: AssetOrderSchema,
    BulkIdErrorReason: BulkIdErrorReasonSchema,
    BulkIdResponseDto: BulkIdResponseDtoSchema,
    BulkIdsDto: BulkIdsDtoSchema,
    ContributorCountResponseDto: ContributorCountResponseDtoSchema,
    CreateAlbumDto: CreateAlbumDtoSchema,
    MapMarkerResponseDto: MapMarkerResponseDtoSchema,
    UpdateAlbumDto: UpdateAlbumDtoSchema,
    UpdateAlbumUserDto: UpdateAlbumUserDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserResponseDto: UserResponseDtoSchema,
  })
  .get('/albums', ({ query }) => { throw new Error('Not implemented') }, {
    query: AlbumsModel.getAllAlbumsQuery,
    response: { 200: AlbumsModel.getAllAlbumsResponse200 },
    detail: {
      tags: ['Albums'],
      summary: 'List all albums',
      description: 'Retrieve a list of albums available to the authenticated user.',
      operationId: 'getAllAlbums',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/albums', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAlbumDto',
    response: { 201: 'AlbumResponseDto' },
    detail: {
      tags: ['Albums'],
      summary: 'Create an album',
      description:
        'Create a new album. The album can also be created with initial users and assets.',
      operationId: 'createAlbum',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/albums/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AlbumsAddAssetsDto',
    response: { 200: 'AlbumsAddAssetsResponseDto' },
    detail: {
      tags: ['Albums'],
      summary: 'Add assets to albums',
      description: 'Send a list of asset IDs and album IDs to add each asset to each album.',
      operationId: 'addAssetsToAlbums',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/albums/statistics', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AlbumStatisticsResponseDto' },
    detail: {
      tags: ['Albums'],
      summary: 'Retrieve album statistics',
      description: 'Returns statistics about the albums available to the authenticated user.',
      operationId: 'getAlbumStatistics',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/albums/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AlbumsModel.getAlbumInfoParams,
    query: AlbumsModel.getAlbumInfoQuery,
    response: { 200: 'AlbumResponseDto' },
    detail: {
      tags: ['Albums'],
      summary: 'Retrieve an album',
      description: 'Retrieve information about a specific album by its ID.',
      operationId: 'getAlbumInfo',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/albums/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlbumsModel.deleteAlbumParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Albums'],
      summary: 'Delete an album',
      description:
        'Delete a specific album by its ID. Note the album is initially trashed and then immediately scheduled for deletion, but relies on a background job to complete the process.',
      operationId: 'deleteAlbum',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .patch('/albums/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AlbumsModel.updateAlbumInfoParams,
    body: 'UpdateAlbumDto',
    response: { 200: 'AlbumResponseDto' },
    detail: {
      tags: ['Albums'],
      summary: 'Update an album',
      description:
        'Update the information of a specific album by its ID. This endpoint can be used to update the album name, description, sort order, etc. However, it is not used to add or remove assets or users from the album.',
      operationId: 'updateAlbumInfo',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/albums/:id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AlbumsModel.addAssetsToAlbumParams,
    body: 'BulkIdsDto',
    response: { 200: AlbumsModel.addAssetsToAlbumResponse200 },
    detail: {
      tags: ['Albums'],
      summary: 'Add assets to an album',
      description: 'Add multiple assets to a specific album by its ID.',
      operationId: 'addAssetsToAlbum',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/albums/:id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AlbumsModel.removeAssetFromAlbumParams,
    body: 'BulkIdsDto',
    response: { 200: AlbumsModel.removeAssetFromAlbumResponse200 },
    detail: {
      tags: ['Albums'],
      summary: 'Remove assets from an album',
      description: 'Remove multiple assets from a specific album by its ID.',
      operationId: 'removeAssetFromAlbum',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/albums/:id/map-markers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AlbumsModel.getAlbumMapMarkersParams,
    query: AlbumsModel.getAlbumMapMarkersQuery,
    response: { 200: AlbumsModel.getAlbumMapMarkersResponse200 },
    detail: {
      tags: ['Albums'],
      summary: 'Retrieve album map markers',
      description: 'Retrieve map marker information for a specific album by its ID.',
      operationId: 'getAlbumMapMarkers',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/albums/:id/user/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AlbumsModel.updateAlbumUserParams,
    body: 'UpdateAlbumUserDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Albums'],
      summary: 'Update user role',
      description: 'Change the role for a specific user in a specific album.',
      operationId: 'updateAlbumUser',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/albums/:id/user/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AlbumsModel.removeUserFromAlbumParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Albums'],
      summary: 'Remove user from album',
      description: 'Remove a user from an album. Use an ID of "me" to leave a shared album.',
      operationId: 'removeUserFromAlbum',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/albums/:id/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AlbumsModel.addUsersToAlbumParams,
    body: 'AddUsersDto',
    response: { 200: 'AlbumResponseDto' },
    detail: {
      tags: ['Albums'],
      summary: 'Share album with users',
      description:
        'Share an album with multiple users. Each user can be given a specific role in the album.',
      operationId: 'addUsersToAlbum',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
