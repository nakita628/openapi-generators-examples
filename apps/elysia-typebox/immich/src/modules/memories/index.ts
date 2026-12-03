import { Elysia, t } from 'elysia'
import {
  AssetResponseDtoSchema,
  AssetStackResponseDtoSchema,
  AssetTypeEnumSchema,
  AssetVisibilitySchema,
  BulkIdErrorReasonSchema,
  BulkIdResponseDtoSchema,
  BulkIdsDtoSchema,
  ExifResponseDtoSchema,
  MemoryCreateDtoSchema,
  MemoryDataDtoSchema,
  MemoryResponseDtoSchema,
  MemoryStatisticsResponseDtoSchema,
  MemoryTypeSchema,
  MemoryUpdateDtoSchema,
  PeopleUserResponseDtoSchema,
  PersonOtherResponseDtoSchema,
  PersonResponseDtoSchema,
  PersonUserRoleSchema,
  TagResponseDtoSchema,
  UserAvatarColorSchema,
  UserResponseDtoSchema,
} from '../../components/schemas'
import { MemoriesModel } from './model'

export const memories = new Elysia()
  .model({
    AssetResponseDto: AssetResponseDtoSchema,
    AssetStackResponseDto: AssetStackResponseDtoSchema,
    AssetTypeEnum: AssetTypeEnumSchema,
    AssetVisibility: AssetVisibilitySchema,
    BulkIdErrorReason: BulkIdErrorReasonSchema,
    BulkIdResponseDto: BulkIdResponseDtoSchema,
    BulkIdsDto: BulkIdsDtoSchema,
    ExifResponseDto: ExifResponseDtoSchema,
    MemoryCreateDto: MemoryCreateDtoSchema,
    MemoryDataDto: MemoryDataDtoSchema,
    MemoryResponseDto: MemoryResponseDtoSchema,
    MemoryStatisticsResponseDto: MemoryStatisticsResponseDtoSchema,
    MemoryType: MemoryTypeSchema,
    MemoryUpdateDto: MemoryUpdateDtoSchema,
    PeopleUserResponseDto: PeopleUserResponseDtoSchema,
    PersonOtherResponseDto: PersonOtherResponseDtoSchema,
    PersonResponseDto: PersonResponseDtoSchema,
    PersonUserRole: PersonUserRoleSchema,
    TagResponseDto: TagResponseDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserResponseDto: UserResponseDtoSchema,
  })
  .get('/memories', ({ query }) => { throw new Error('Not implemented') }, {
    query: MemoriesModel.searchMemoriesQuery,
    response: { 200: MemoriesModel.searchMemoriesResponse200 },
    detail: {
      tags: ['Memories'],
      summary: 'Retrieve memories',
      description:
        'Retrieve a list of memories. Memories are sorted descending by creation date by default, although they can also be sorted in ascending order, or randomly.',
      operationId: 'searchMemories',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/memories', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MemoryCreateDto',
    response: { 201: 'MemoryResponseDto' },
    detail: {
      tags: ['Memories'],
      summary: 'Create a memory',
      description:
        'Create a new memory by providing a name, description, and a list of asset IDs to include in the memory.',
      operationId: 'createMemory',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/memories/statistics', ({ query }) => { throw new Error('Not implemented') }, {
    query: MemoriesModel.memoriesStatisticsQuery,
    response: { 200: 'MemoryStatisticsResponseDto' },
    detail: {
      tags: ['Memories'],
      summary: 'Retrieve memories statistics',
      description:
        'Retrieve statistics about memories, such as total count and other relevant metrics.',
      operationId: 'memoriesStatistics',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/memories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MemoriesModel.getMemoryParams,
    response: { 200: 'MemoryResponseDto' },
    detail: {
      tags: ['Memories'],
      summary: 'Retrieve a memory',
      description: 'Retrieve a specific memory by its ID.',
      operationId: 'getMemory',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/memories/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MemoriesModel.updateMemoryParams,
    body: 'MemoryUpdateDto',
    response: { 200: 'MemoryResponseDto' },
    detail: {
      tags: ['Memories'],
      summary: 'Update a memory',
      description: 'Update an existing memory by its ID.',
      operationId: 'updateMemory',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/memories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MemoriesModel.deleteMemoryParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Memories'],
      summary: 'Delete a memory',
      description: 'Delete a specific memory by its ID.',
      operationId: 'deleteMemory',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/memories/:id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MemoriesModel.addMemoryAssetsParams,
    body: 'BulkIdsDto',
    response: { 200: MemoriesModel.addMemoryAssetsResponse200 },
    detail: {
      tags: ['Memories'],
      summary: 'Add assets to a memory',
      description: 'Add a list of asset IDs to a specific memory.',
      operationId: 'addMemoryAssets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/memories/:id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MemoriesModel.removeMemoryAssetsParams,
    body: 'BulkIdsDto',
    response: { 200: MemoriesModel.removeMemoryAssetsResponse200 },
    detail: {
      tags: ['Memories'],
      summary: 'Remove assets from a memory',
      description: 'Remove a list of asset IDs from a specific memory.',
      operationId: 'removeMemoryAssets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
