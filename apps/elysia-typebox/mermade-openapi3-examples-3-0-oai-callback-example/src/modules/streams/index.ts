import { Elysia } from 'elysia'
import { StreamsModel } from './model'

export const streams = new Elysia().post('/streams', ({ query }) => { throw new Error('Not implemented') }, {
  query: StreamsModel.postStreamsQuery,
  response: { 201: StreamsModel.postStreamsResponse201 },
  detail: {
    tags: [],
    description: 'subscribes a client to receive out-of-band data',
    operationId: 'postStreams',
    callbacks: {
      onData: {
        '{$request.query.callbackUrl}/data': {
          post: {
            requestBody: {
              description: 'subscription payload',
              content: {
                'application/json': {
                  schema: {
                    properties: {
                      timestamp: { type: 'string', format: 'date-time' },
                      userData: { type: 'string' },
                    },
                  },
                },
              },
            },
            responses: {
              '202': {
                description:
                  'Your server implementation should return this HTTP status code\nif the data was received successfully\n',
              },
              '204': {
                description:
                  'Your server should return this HTTP status code if no longer interested\nin further updates\n',
              },
            },
          },
        },
      },
    },
  },
})
