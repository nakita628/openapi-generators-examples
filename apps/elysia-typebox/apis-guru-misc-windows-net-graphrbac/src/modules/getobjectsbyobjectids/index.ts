import { Elysia } from 'elysia'
import {
  DirectoryObjectSchema,
  DirectoryObjectListResultSchema,
  GetObjectsParametersSchema,
} from '../../components/schemas'
import { GetobjectsbyobjectidsModel } from './model'

export const getobjectsbyobjectids = new Elysia()
  .model({
    DirectoryObject: DirectoryObjectSchema,
    DirectoryObjectListResult: DirectoryObjectListResultSchema,
    GetObjectsParameters: GetObjectsParametersSchema,
  })
  .post('/:tenantID/getObjectsByObjectIds', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GetobjectsbyobjectidsModel.Objects_GetObjectsByObjectIdsParams,
    query: GetobjectsbyobjectidsModel.Objects_GetObjectsByObjectIdsQuery,
    body: 'GetObjectsParameters',
    response: { 200: 'DirectoryObjectListResult' },
    detail: {
      tags: ['Objects'],
      description:
        'Gets the directory objects specified in a list of object IDs. You can also specify which resource collections (users, groups, etc.) should be searched by specifying the optional types parameter.',
      operationId: 'Objects_GetObjectsByObjectIds',
    },
  })
