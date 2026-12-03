import { Elysia } from 'elysia'
import {
  ActivitySchema,
  CollectionsSchema,
  ErrorSchema,
  FilesSchema,
  FoldersSchema,
  MetadataSchema,
  RolesSchema,
  UsersSchema,
} from '../../components/schemas'
import { ActivityModel } from './model'

export const activity = new Elysia()
  .model({
    Activity: ActivitySchema,
    Collections: CollectionsSchema,
    Error: ErrorSchema,
    Files: FilesSchema,
    Folders: FoldersSchema,
    Metadata: MetadataSchema,
    Roles: RolesSchema,
    Users: UsersSchema,
  })
  .get('/activity', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActivityModel.getActivitiesQuery,
    response: {
      200: ActivityModel.getActivitiesResponse200,
      401: ActivityModel.getActivitiesResponse401,
      404: ActivityModel.getActivitiesResponse404,
    },
    detail: {
      tags: ['Activity'],
      summary: 'List Activity Actions',
      description: 'Returns a list of activity actions.',
      operationId: 'getActivities',
    },
  })
  .get('/activity/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActivityModel.getActivityParams,
    query: ActivityModel.getActivityQuery,
    response: {
      200: ActivityModel.getActivityResponse200,
      401: ActivityModel.getActivityResponse401,
      404: ActivityModel.getActivityResponse404,
    },
    detail: {
      tags: ['Activity'],
      summary: 'Retrieve an Activity Action',
      description:
        'Retrieves the details of an existing activity action. Provide the primary key of the activity action and Directus will return the corresponding information.',
      operationId: 'getActivity',
    },
  })
