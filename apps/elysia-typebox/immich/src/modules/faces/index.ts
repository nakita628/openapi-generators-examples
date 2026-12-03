import { Elysia, t } from 'elysia'
import {
  AssetFaceCreateDtoSchema,
  AssetFaceDeleteDtoSchema,
  AssetFaceResponseDtoSchema,
  FaceDtoSchema,
  PeopleUserResponseDtoSchema,
  PersonOtherResponseDtoSchema,
  PersonResponseDtoSchema,
  PersonUserRoleSchema,
  SourceTypeSchema,
  UserAvatarColorSchema,
} from '../../components/schemas'
import { FacesModel } from './model'

export const faces = new Elysia()
  .model({
    AssetFaceCreateDto: AssetFaceCreateDtoSchema,
    AssetFaceDeleteDto: AssetFaceDeleteDtoSchema,
    AssetFaceResponseDto: AssetFaceResponseDtoSchema,
    FaceDto: FaceDtoSchema,
    PeopleUserResponseDto: PeopleUserResponseDtoSchema,
    PersonOtherResponseDto: PersonOtherResponseDtoSchema,
    PersonResponseDto: PersonResponseDtoSchema,
    PersonUserRole: PersonUserRoleSchema,
    SourceType: SourceTypeSchema,
    UserAvatarColor: UserAvatarColorSchema,
  })
  .get('/faces', ({ query }) => { throw new Error('Not implemented') }, {
    query: FacesModel.getFacesQuery,
    response: { 200: FacesModel.getFacesResponse200 },
    detail: {
      tags: ['Faces'],
      summary: 'Retrieve faces for asset',
      description: 'Retrieve all faces belonging to an asset.',
      operationId: 'getFaces',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/faces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AssetFaceCreateDto',
    response: { 201: t.Void() },
    detail: {
      tags: ['Faces'],
      summary: 'Create a face',
      description:
        'Create a new face that has not been discovered by facial recognition. The content of the bounding box is considered a face.',
      operationId: 'createFace',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/faces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FacesModel.reassignFacesByIdParams,
    body: 'FaceDto',
    response: { 200: 'PersonResponseDto' },
    detail: {
      tags: ['Faces'],
      summary: 'Re-assign a face to another person',
      description:
        'Re-assign the face provided in the body to the person identified by the id in the path parameter.',
      operationId: 'reassignFacesById',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/faces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FacesModel.deleteFaceParams,
    body: 'AssetFaceDeleteDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Faces'],
      summary: 'Delete a face',
      description: 'Delete a face identified by the id. Optionally can be force deleted.',
      operationId: 'deleteFace',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
