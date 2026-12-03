import { Elysia } from 'elysia'
import {
  DirectoryObjectSchema,
  DirectoryObjectListResultSchema,
  ErrorMessageSchema,
  GraphErrorSchema,
  OdataErrorSchema,
  SignInNameSchema,
  UserSchema,
} from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    DirectoryObject: DirectoryObjectSchema,
    DirectoryObjectListResult: DirectoryObjectListResultSchema,
    ErrorMessage: ErrorMessageSchema,
    GraphError: GraphErrorSchema,
    OdataError: OdataErrorSchema,
    SignInName: SignInNameSchema,
    User: UserSchema,
  })
  .get('/:tenantID/me', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.SignedInUser_GetParams,
    query: MeModel.SignedInUser_GetQuery,
    response: { 200: 'User', default: 'GraphError' },
    detail: {
      tags: ['SignedInUser'],
      description: 'Gets the details for the currently logged-in user.',
      operationId: 'SignedInUser_Get',
    },
  })
  .get('/:tenantID/me/ownedObjects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MeModel.SignedInUser_ListOwnedObjectsParams,
    query: MeModel.SignedInUser_ListOwnedObjectsQuery,
    response: { 200: 'DirectoryObjectListResult', default: 'GraphError' },
    detail: {
      tags: ['SignedInUser'],
      description: 'Get the list of directory objects that are owned by the user.',
      operationId: 'SignedInUser_ListOwnedObjects',
    },
  })
