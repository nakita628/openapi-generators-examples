import { Elysia } from 'elysia'
import {
  BaseModelSchema,
  PermissionTypeSchema,
  ProblemDetailSchema,
} from '../../components/schemas'
import { PermissionTypesModel } from './model'

export const permissionTypes = new Elysia()
  .model({
    BaseModel: BaseModelSchema,
    PermissionType: PermissionTypeSchema,
    ProblemDetail: ProblemDetailSchema,
  })
  .get('/permission_types', () => { throw new Error('Not implemented') }, {
    response: {
      200: PermissionTypesModel.story_permission_types_getResponse200,
      401: 'ProblemDetail',
      403: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Permissions'],
      summary: 'Permissions: List Permission Types',
      description: 'Returns a list of possible user permission types',
      operationId: 'story_permission_types_get',
    },
  })
