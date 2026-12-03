import { Elysia, t } from 'elysia'
import {
  BulkIdErrorReasonSchema,
  BulkIdResponseDtoSchema,
  BulkIdsDtoSchema,
  TagBulkAssetsDtoSchema,
  TagBulkAssetsResponseDtoSchema,
  TagCreateDtoSchema,
  TagResponseDtoSchema,
  TagUpdateDtoSchema,
  TagUpsertDtoSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    BulkIdErrorReason: BulkIdErrorReasonSchema,
    BulkIdResponseDto: BulkIdResponseDtoSchema,
    BulkIdsDto: BulkIdsDtoSchema,
    TagBulkAssetsDto: TagBulkAssetsDtoSchema,
    TagBulkAssetsResponseDto: TagBulkAssetsResponseDtoSchema,
    TagCreateDto: TagCreateDtoSchema,
    TagResponseDto: TagResponseDtoSchema,
    TagUpdateDto: TagUpdateDtoSchema,
    TagUpsertDto: TagUpsertDtoSchema,
  })
  .get('/tags', () => { throw new Error('Not implemented') }, {
    response: { 200: TagsModel.getAllTagsResponse200 },
    detail: {
      tags: ['Tags'],
      summary: 'Retrieve tags',
      description: 'Retrieve a list of all tags.',
      operationId: 'getAllTags',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagUpsertDto',
    response: { 200: TagsModel.upsertTagsResponse200 },
    detail: {
      tags: ['Tags'],
      summary: 'Upsert tags',
      description: 'Create or update multiple tags in a single request.',
      operationId: 'upsertTags',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagCreateDto',
    response: { 201: 'TagResponseDto' },
    detail: {
      tags: ['Tags'],
      summary: 'Create a tag',
      description: 'Create a new tag by providing a name and optional color.',
      operationId: 'createTag',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/tags/assets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagBulkAssetsDto',
    response: { 200: 'TagBulkAssetsResponseDto' },
    detail: {
      tags: ['Tags'],
      summary: 'Tag assets',
      description: 'Add multiple tags to multiple assets in a single request.',
      operationId: 'bulkTagAssets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/tags/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagByIdParams,
    response: { 200: 'TagResponseDto' },
    detail: {
      tags: ['Tags'],
      summary: 'Retrieve a tag',
      description: 'Retrieve a specific tag by its ID.',
      operationId: 'getTagById',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/tags/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.updateTagParams,
    body: 'TagUpdateDto',
    response: { 200: 'TagResponseDto' },
    detail: {
      tags: ['Tags'],
      summary: 'Update a tag',
      description: 'Update an existing tag identified by its ID.',
      operationId: 'updateTag',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/tags/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.deleteTagParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tag',
      description: 'Delete a specific tag by its ID.',
      operationId: 'deleteTag',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/tags/:id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.tagAssetsParams,
    body: 'BulkIdsDto',
    response: { 200: TagsModel.tagAssetsResponse200 },
    detail: {
      tags: ['Tags'],
      summary: 'Tag assets',
      description: 'Add a tag to all the specified assets.',
      operationId: 'tagAssets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/tags/:id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.untagAssetsParams,
    body: 'BulkIdsDto',
    response: { 200: TagsModel.untagAssetsResponse200 },
    detail: {
      tags: ['Tags'],
      summary: 'Untag assets',
      description: 'Remove a tag from all the specified assets.',
      operationId: 'untagAssets',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
