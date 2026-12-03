import { Elysia } from 'elysia'
import { DriveSchema } from '../../components/schemas'
import { DrivesModel } from './model'

export const drives = new Elysia()
  .model({ Drive: DriveSchema })
  .get('/drives', ({ query }) => { throw new Error('Not implemented') }, {
    query: DrivesModel.getDrivesQuery,
    response: { 200: DrivesModel.getDrivesResponse200 },
    detail: {
      tags: ['drives'],
      summary: 'Drive data and results',
      description: 'Get game drives',
      operationId: 'getDrives',
    },
  })
