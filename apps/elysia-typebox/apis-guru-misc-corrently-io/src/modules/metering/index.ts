import { Elysia } from 'elysia'
import { MeteringModel } from './model'

export const metering = new Elysia()
  .get('/metering/reading', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeteringModel.meteringGetQuery,
    response: { 200: MeteringModel.meteringGetResponse200 },
    detail: {
      tags: ['Metering (Decorator)'],
      summary: 'Meter Reading',
      description: 'Retrieves a metered reading using account (Stromkonto).\n',
      operationId: 'meteringGet',
    },
  })
  .post('/metering/reading', ({ body }) => { throw new Error('Not implemented') }, {
    body: MeteringModel.meteringPostBody,
    response: { 200: MeteringModel.meteringPostResponse200 },
    detail: {
      tags: ['Metering (Decorator)'],
      summary: 'Meter Reading',
      description:
        'Post meter reading and get it decorated. Best practice is to first create a new Stromkonto with the register method and choose a nice secret to protect updates. Now regularly send updates to get readings (consumption) split into green power (1.8.1) and grey power (1.8.2).\n',
      operationId: 'meteringPost',
    },
  })
