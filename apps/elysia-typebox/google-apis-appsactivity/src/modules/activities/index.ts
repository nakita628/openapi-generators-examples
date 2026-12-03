import { Elysia } from 'elysia'
import {
  ActivitySchema,
  EventSchema,
  ListActivitiesResponseSchema,
  MoveSchema,
  ParentSchema,
  PermissionSchema,
  PermissionChangeSchema,
  PhotoSchema,
  RenameSchema,
  TargetSchema,
  UserSchema,
} from '../../components/schemas'
import { ActivitiesModel } from './model'

export const activities = new Elysia()
  .model({
    Activity: ActivitySchema,
    Event: EventSchema,
    ListActivitiesResponse: ListActivitiesResponseSchema,
    Move: MoveSchema,
    Parent: ParentSchema,
    Permission: PermissionSchema,
    PermissionChange: PermissionChangeSchema,
    Photo: PhotoSchema,
    Rename: RenameSchema,
    Target: TargetSchema,
    User: UserSchema,
  })
  .get('/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActivitiesModel.appsactivityActivitiesListQuery,
    response: { 200: 'ListActivitiesResponse' },
    detail: {
      tags: ['activities'],
      description:
        'Returns a list of activities visible to the current logged in user. Visible activities are determined by the visibility settings of the object that was acted on, e.g. Drive files a user can see. An activity is a record of past events. Multiple events may be merged if they are similar. A request is scoped to activities from a given Google service using the source parameter.',
      operationId: 'appsactivity.activities.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/activity'],
          Oauth2c: ['https://www.googleapis.com/auth/activity'],
        },
      ],
    },
  })
