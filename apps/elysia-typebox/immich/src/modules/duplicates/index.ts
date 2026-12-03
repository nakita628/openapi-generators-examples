import { Elysia, t } from 'elysia'
import {
  AssetResponseDtoSchema,
  AssetStackResponseDtoSchema,
  AssetTypeEnumSchema,
  AssetVisibilitySchema,
  BulkIdErrorReasonSchema,
  BulkIdResponseDtoSchema,
  BulkIdsDtoSchema,
  DuplicateResolveDtoSchema,
  DuplicateResolveGroupDtoSchema,
  DuplicateResponseDtoSchema,
  ExifResponseDtoSchema,
  PeopleUserResponseDtoSchema,
  PersonOtherResponseDtoSchema,
  PersonResponseDtoSchema,
  PersonUserRoleSchema,
  TagResponseDtoSchema,
  UserAvatarColorSchema,
  UserResponseDtoSchema,
} from '../../components/schemas'
import { DuplicatesModel } from './model'

export const duplicates = new Elysia()
  .model({
    AssetResponseDto: AssetResponseDtoSchema,
    AssetStackResponseDto: AssetStackResponseDtoSchema,
    AssetTypeEnum: AssetTypeEnumSchema,
    AssetVisibility: AssetVisibilitySchema,
    BulkIdErrorReason: BulkIdErrorReasonSchema,
    BulkIdResponseDto: BulkIdResponseDtoSchema,
    BulkIdsDto: BulkIdsDtoSchema,
    DuplicateResolveDto: DuplicateResolveDtoSchema,
    DuplicateResolveGroupDto: DuplicateResolveGroupDtoSchema,
    DuplicateResponseDto: DuplicateResponseDtoSchema,
    ExifResponseDto: ExifResponseDtoSchema,
    PeopleUserResponseDto: PeopleUserResponseDtoSchema,
    PersonOtherResponseDto: PersonOtherResponseDtoSchema,
    PersonResponseDto: PersonResponseDtoSchema,
    PersonUserRole: PersonUserRoleSchema,
    TagResponseDto: TagResponseDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserResponseDto: UserResponseDtoSchema,
  })
  .get('/duplicates', () => { throw new Error('Not implemented') }, {
    response: { 200: DuplicatesModel.getAssetDuplicatesResponse200 },
    detail: {
      tags: ['Duplicates'],
      summary: 'Retrieve duplicates',
      description: 'Retrieve a list of duplicate assets available to the authenticated user.',
      operationId: 'getAssetDuplicates',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/duplicates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkIdsDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Duplicates'],
      summary: 'Delete duplicates',
      description: 'Delete multiple duplicate assets specified by their IDs.',
      operationId: 'deleteDuplicates',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/duplicates/resolve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DuplicateResolveDto',
    response: { 200: DuplicatesModel.resolveDuplicatesResponse200 },
    detail: {
      tags: ['Duplicates'],
      summary: 'Resolve duplicate groups',
      description:
        'Resolve duplicate groups by synchronizing metadata across assets and deleting/trashing duplicates.',
      operationId: 'resolveDuplicates',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/duplicates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DuplicatesModel.deleteDuplicateParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Duplicates'],
      summary: 'Dismiss a duplicate group',
      description:
        'Dismiss a duplicate group by its ID, unlinking all assets in the group without deleting them.',
      operationId: 'deleteDuplicate',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
