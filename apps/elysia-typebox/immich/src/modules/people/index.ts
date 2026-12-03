import { Elysia, t } from 'elysia'
import {
  AssetFaceUpdateDtoSchema,
  AssetFaceUpdateItemSchema,
  BulkIdErrorReasonSchema,
  BulkIdResponseDtoSchema,
  MergePersonDtoSchema,
  PeopleDeleteDtoSchema,
  PeopleResponseDtoSchema,
  PeopleUpdateDtoSchema,
  PeopleUpdateItemSchema,
  PeopleUserResponseDtoSchema,
  PeopleUsersUpsertDtoSchema,
  PeopleUsersUpsertTypeSchema,
  PersonCreateDtoSchema,
  PersonDeleteDtoSchema,
  PersonOtherResponseDtoSchema,
  PersonResponseDtoSchema,
  PersonStatisticsResponseDtoSchema,
  PersonUpdateDtoSchema,
  PersonUserRoleSchema,
  PersonUsersDeleteDtoSchema,
  PersonUsersResponseDtoSchema,
  UserAvatarColorSchema,
  UserResponseDtoSchema,
} from '../../components/schemas'
import { PeopleModel } from './model'

export const people = new Elysia()
  .model({
    AssetFaceUpdateDto: AssetFaceUpdateDtoSchema,
    AssetFaceUpdateItem: AssetFaceUpdateItemSchema,
    BulkIdErrorReason: BulkIdErrorReasonSchema,
    BulkIdResponseDto: BulkIdResponseDtoSchema,
    MergePersonDto: MergePersonDtoSchema,
    PeopleDeleteDto: PeopleDeleteDtoSchema,
    PeopleResponseDto: PeopleResponseDtoSchema,
    PeopleUpdateDto: PeopleUpdateDtoSchema,
    PeopleUpdateItem: PeopleUpdateItemSchema,
    PeopleUserResponseDto: PeopleUserResponseDtoSchema,
    PeopleUsersUpsertDto: PeopleUsersUpsertDtoSchema,
    PeopleUsersUpsertType: PeopleUsersUpsertTypeSchema,
    PersonCreateDto: PersonCreateDtoSchema,
    PersonDeleteDto: PersonDeleteDtoSchema,
    PersonOtherResponseDto: PersonOtherResponseDtoSchema,
    PersonResponseDto: PersonResponseDtoSchema,
    PersonStatisticsResponseDto: PersonStatisticsResponseDtoSchema,
    PersonUpdateDto: PersonUpdateDtoSchema,
    PersonUserRole: PersonUserRoleSchema,
    PersonUsersDeleteDto: PersonUsersDeleteDtoSchema,
    PersonUsersResponseDto: PersonUsersResponseDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserResponseDto: UserResponseDtoSchema,
  })
  .get('/people', ({ query }) => { throw new Error('Not implemented') }, {
    query: PeopleModel.getAllPeopleQuery,
    response: { 200: 'PeopleResponseDto' },
    detail: {
      tags: ['People'],
      summary: 'Get all people',
      description: 'Retrieve a list of all people.',
      operationId: 'getAllPeople',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/people', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PeopleUpdateDto',
    response: { 200: PeopleModel.updatePeopleResponse200 },
    detail: {
      tags: ['People'],
      summary: 'Update people',
      description: 'Bulk update multiple people at once.',
      operationId: 'updatePeople',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/people', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PersonCreateDto',
    response: { 201: 'PersonResponseDto' },
    detail: {
      tags: ['People'],
      summary: 'Create a person',
      description: 'Create a new person that can have multiple faces assigned to them.',
      operationId: 'createPerson',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/people', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PeopleDeleteDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Delete people',
      description: 'Bulk delete a list of people at once.',
      operationId: 'deletePeople',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/people/merge', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MergePersonDto',
    response: { 200: PeopleModel.mergePeopleResponse200 },
    detail: {
      tags: ['People'],
      summary: 'Merge people',
      description:
        'Merge an ordered list of people together into a single person. The final name and birth date are always the first defined value, following the order. Also automatically merges people for other users in the cluster group, skipping people that would result in overriding a previously set name or birth date.',
      operationId: 'mergePeople',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/people/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: PeopleModel.getUsersForPeopleQuery,
    response: { 200: 'PersonUsersResponseDto' },
    detail: {
      tags: ['People'],
      summary: 'Get people access',
      description: 'Retrieve a list of users and the people to which they have been given access',
      operationId: 'getUsersForPeople',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/people/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PeopleUsersUpsertDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Upsert user access',
      description: 'Give users access to people',
      operationId: 'upsertPeopleUsers',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/people/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PersonUsersDeleteDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Remove users from people',
      description: 'Remove user access to people',
      operationId: 'removeUsersFromPeople',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/people/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.getPersonParams,
    response: { 200: 'PersonResponseDto' },
    detail: {
      tags: ['People'],
      summary: 'Get a person',
      description: 'Retrieve a person by id.',
      operationId: 'getPerson',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/people/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.updatePersonParams,
    body: 'PersonUpdateDto',
    response: { 200: 'PersonResponseDto' },
    detail: {
      tags: ['People'],
      summary: 'Update person',
      description: 'Update an individual person.',
      operationId: 'updatePerson',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/people/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.deletePersonParams,
    body: 'PersonDeleteDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Delete person',
      description: 'Delete an individual person.',
      operationId: 'deletePerson',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/people/:id/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.mergePersonLegacyParams,
    body: 'MergePersonDto',
    response: { 200: PeopleModel.mergePersonLegacyResponse200 },
    detail: {
      tags: ['People', 'Deprecated'],
      summary: 'Merge people',
      description: 'Merge a list of people into the person specified in the path parameter.',
      operationId: 'mergePersonLegacy',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/people/:id/reassign', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.reassignFacesParams,
    body: 'AssetFaceUpdateDto',
    response: { 200: PeopleModel.reassignFacesResponse200 },
    detail: {
      tags: ['People'],
      summary: 'Reassign faces',
      description: 'Bulk reassign a list of faces to a different person.',
      operationId: 'reassignFaces',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/people/:id/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.getPersonStatisticsParams,
    response: { 200: 'PersonStatisticsResponseDto' },
    detail: {
      tags: ['People'],
      summary: 'Get person statistics',
      description: 'Retrieve statistics about a specific person.',
      operationId: 'getPersonStatistics',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/people/:id/thumbnail', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeopleModel.getPersonThumbnailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['People'],
      summary: 'Get person thumbnail',
      description: 'Retrieve the thumbnail file for a person.',
      operationId: 'getPersonThumbnail',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
