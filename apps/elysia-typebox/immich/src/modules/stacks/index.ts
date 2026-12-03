import { Elysia, t } from 'elysia'
import {
  AssetResponseDtoSchema,
  AssetStackResponseDtoSchema,
  AssetTypeEnumSchema,
  AssetVisibilitySchema,
  BulkIdsDtoSchema,
  ExifResponseDtoSchema,
  PeopleUserResponseDtoSchema,
  PersonOtherResponseDtoSchema,
  PersonResponseDtoSchema,
  PersonUserRoleSchema,
  StackCreateDtoSchema,
  StackResponseDtoSchema,
  StackUpdateDtoSchema,
  TagResponseDtoSchema,
  UserAvatarColorSchema,
  UserResponseDtoSchema,
} from '../../components/schemas'
import { StacksModel } from './model'

export const stacks = new Elysia()
  .model({
    AssetResponseDto: AssetResponseDtoSchema,
    AssetStackResponseDto: AssetStackResponseDtoSchema,
    AssetTypeEnum: AssetTypeEnumSchema,
    AssetVisibility: AssetVisibilitySchema,
    BulkIdsDto: BulkIdsDtoSchema,
    ExifResponseDto: ExifResponseDtoSchema,
    PeopleUserResponseDto: PeopleUserResponseDtoSchema,
    PersonOtherResponseDto: PersonOtherResponseDtoSchema,
    PersonResponseDto: PersonResponseDtoSchema,
    PersonUserRole: PersonUserRoleSchema,
    StackCreateDto: StackCreateDtoSchema,
    StackResponseDto: StackResponseDtoSchema,
    StackUpdateDto: StackUpdateDtoSchema,
    TagResponseDto: TagResponseDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserResponseDto: UserResponseDtoSchema,
  })
  .get('/stacks', ({ query }) => { throw new Error('Not implemented') }, {
    query: StacksModel.searchStacksQuery,
    response: { 200: StacksModel.searchStacksResponse200 },
    detail: {
      tags: ['Stacks'],
      summary: 'Retrieve stacks',
      description: 'Retrieve a list of stacks.',
      operationId: 'searchStacks',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/stacks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StackCreateDto',
    response: { 201: 'StackResponseDto' },
    detail: {
      tags: ['Stacks'],
      summary: 'Create a stack',
      description:
        'Create a new stack by providing a name and a list of asset IDs to include in the stack. If any of the provided asset IDs are primary assets of an existing stack, the existing stack will be merged into the newly created stack.',
      operationId: 'createStack',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/stacks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkIdsDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Stacks'],
      summary: 'Delete stacks',
      description: 'Delete multiple stacks by providing a list of stack IDs.',
      operationId: 'deleteStacks',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/stacks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StacksModel.getStackParams,
    response: { 200: 'StackResponseDto' },
    detail: {
      tags: ['Stacks'],
      summary: 'Retrieve a stack',
      description: 'Retrieve a specific stack by its ID.',
      operationId: 'getStack',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/stacks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StacksModel.updateStackParams,
    body: 'StackUpdateDto',
    response: { 200: 'StackResponseDto' },
    detail: {
      tags: ['Stacks'],
      summary: 'Update a stack',
      description: 'Update an existing stack by its ID.',
      operationId: 'updateStack',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/stacks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StacksModel.deleteStackParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Stacks'],
      summary: 'Delete a stack',
      description: 'Delete a specific stack by its ID.',
      operationId: 'deleteStack',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/stacks/:id/assets/:assetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: StacksModel.removeAssetFromStackParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Stacks'],
      summary: 'Remove an asset from a stack',
      description: 'Remove a specific asset from a stack by providing the stack ID and asset ID.',
      operationId: 'removeAssetFromStack',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
