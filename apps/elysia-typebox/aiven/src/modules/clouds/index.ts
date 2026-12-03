import { Elysia } from 'elysia'
import { ListCloudsResponseSchema } from '../../components/schemas'
import { CloudsModel } from './model'

export const clouds = new Elysia()
  .model({ ListCloudsResponse: ListCloudsResponseSchema })
  .get('/clouds', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListCloudsResponse' },
    detail: {
      tags: ['Cloud_platforms'],
      summary: 'List cloud platforms',
      description: '<p>Returns a list of available cloud platforms.</p>',
      operationId: 'ListClouds',
    },
  })
