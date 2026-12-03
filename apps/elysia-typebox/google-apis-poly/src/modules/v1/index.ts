import { Elysia } from 'elysia'
import {
  AssetSchema,
  FileSchema,
  FormatSchema,
  FormatComplexitySchema,
  ListAssetsResponseSchema,
  ListLikedAssetsResponseSchema,
  ListUserAssetsResponseSchema,
  PresentationParamsSchema,
  QuaternionSchema,
  RemixInfoSchema,
  UserAssetSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Asset: AssetSchema,
    File: FileSchema,
    Format: FormatSchema,
    FormatComplexity: FormatComplexitySchema,
    ListAssetsResponse: ListAssetsResponseSchema,
    ListLikedAssetsResponse: ListLikedAssetsResponseSchema,
    ListUserAssetsResponse: ListUserAssetsResponseSchema,
    PresentationParams: PresentationParamsSchema,
    Quaternion: QuaternionSchema,
    RemixInfo: RemixInfoSchema,
    UserAsset: UserAssetSchema,
  })
  .get('/v1/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.polyAssetsListQuery,
    response: { 200: 'ListAssetsResponse' },
    detail: {
      tags: ['assets'],
      description:
        'Lists all public, remixable assets. These are assets with an access level of PUBLIC and published under the CC-By license.',
      operationId: 'poly.assets.list',
    },
  })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.polyAssetsGetParams,
    query: V1Model.polyAssetsGetQuery,
    response: { 200: 'Asset' },
    detail: {
      tags: ['assets'],
      description:
        'Returns detailed information about an asset given its name. PRIVATE assets are returned only if the currently authenticated user (via OAuth token) is the author of the asset.',
      operationId: 'poly.assets.get',
    },
  })
  .get('/v1/:name/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.polyUsersAssetsListParams,
    query: V1Model.polyUsersAssetsListQuery,
    response: { 200: 'ListUserAssetsResponse' },
    detail: {
      tags: ['users'],
      description:
        "Lists assets authored by the given user. Only the value 'me', representing the currently-authenticated user, is supported. May include assets with an access level of PRIVATE or UNLISTED and assets which are All Rights Reserved for the currently-authenticated user.",
      operationId: 'poly.users.assets.list',
    },
  })
  .get('/v1/:name/likedassets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.polyUsersLikedassetsListParams,
    query: V1Model.polyUsersLikedassetsListQuery,
    response: { 200: 'ListLikedAssetsResponse' },
    detail: {
      tags: ['users'],
      description:
        "Lists assets that the user has liked. Only the value 'me', representing the currently-authenticated user, is supported. May include assets with an access level of UNLISTED.",
      operationId: 'poly.users.likedassets.list',
    },
  })
