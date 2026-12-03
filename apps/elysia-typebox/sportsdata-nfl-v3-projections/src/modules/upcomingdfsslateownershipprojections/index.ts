import { Elysia } from 'elysia'
import {
  DfsSlatePlayerOwnershipProjectionSchema,
  DfsSlateWithOwnershipProjectionSchema,
} from '../../components/schemas'
import { UpcomingdfsslateownershipprojectionsModel } from './model'

export const upcomingdfsslateownershipprojections = new Elysia()
  .model({
    DfsSlatePlayerOwnershipProjection: DfsSlatePlayerOwnershipProjectionSchema,
    DfsSlateWithOwnershipProjection: DfsSlateWithOwnershipProjectionSchema,
  })
  .get('/:format/UpcomingDfsSlateOwnershipProjections', ({ params }) => { throw new Error('Not implemented') }, {
    params: UpcomingdfsslateownershipprojectionsModel.UpcomingDfsSlateOwnershipProjectionsParams,
    response: {
      200: UpcomingdfsslateownershipprojectionsModel.UpcomingDfsSlateOwnershipProjectionsResponse200,
    },
    detail: {
      tags: [],
      summary: 'Upcoming DFS Slate Ownership Projections',
      description:
        'Grabs DFS Slates which have not yet started for which we have DFS Ownership projections. ',
      operationId: 'UpcomingDfsSlateOwnershipProjections',
    },
  })
