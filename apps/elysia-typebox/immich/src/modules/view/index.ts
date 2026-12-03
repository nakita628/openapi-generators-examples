import { Elysia } from 'elysia'
import {
  AssetResponseDtoSchema,
  AssetStackResponseDtoSchema,
  AssetTypeEnumSchema,
  AssetVisibilitySchema,
  ExifResponseDtoSchema,
  PeopleUserResponseDtoSchema,
  PersonOtherResponseDtoSchema,
  PersonResponseDtoSchema,
  PersonUserRoleSchema,
  TagResponseDtoSchema,
  UserAvatarColorSchema,
  UserResponseDtoSchema,
} from '../../components/schemas'
import { ViewModel } from './model'

export const view = new Elysia()
  .model({
    AssetResponseDto: AssetResponseDtoSchema,
    AssetStackResponseDto: AssetStackResponseDtoSchema,
    AssetTypeEnum: AssetTypeEnumSchema,
    AssetVisibility: AssetVisibilitySchema,
    ExifResponseDto: ExifResponseDtoSchema,
    PeopleUserResponseDto: PeopleUserResponseDtoSchema,
    PersonOtherResponseDto: PersonOtherResponseDtoSchema,
    PersonResponseDto: PersonResponseDtoSchema,
    PersonUserRole: PersonUserRoleSchema,
    TagResponseDto: TagResponseDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserResponseDto: UserResponseDtoSchema,
  })
  .get('/view/folder', ({ query }) => { throw new Error('Not implemented') }, {
    query: ViewModel.getAssetsByOriginalPathQuery,
    response: { 200: ViewModel.getAssetsByOriginalPathResponse200 },
    detail: {
      tags: ['Views'],
      summary: 'Retrieve assets by original path',
      description: 'Retrieve assets that are children of a specific folder.',
      operationId: 'getAssetsByOriginalPath',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/view/folder/unique-paths', () => { throw new Error('Not implemented') }, {
    response: { 200: ViewModel.getUniqueOriginalPathsResponse200 },
    detail: {
      tags: ['Views'],
      summary: 'Retrieve unique paths',
      description: 'Retrieve a list of unique folder paths from asset original paths.',
      operationId: 'getUniqueOriginalPaths',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
