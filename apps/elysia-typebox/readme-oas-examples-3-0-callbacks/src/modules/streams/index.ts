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
                    type: 'object',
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
                  'Your server implementation should return this HTTP status code if the data was received successfully',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        User: {
                          type: 'object',
                          properties: { email: { type: 'string' }, name: { type: 'string' } },
                        },
                      },
                    },
                    examples: {
                      user: {
                        value: { user: { email: 'test@example.com', name: 'Test user name' } },
                      },
                    },
                  },
                },
              },
              '204': {
                description:
                  'Your server should return this HTTP status code if no longer interested in further updates',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        email: { type: 'string' },
                        name: { type: 'string' },
                        id: { type: 'integer', format: 'int64' },
                      },
                    },
                    example: { id: 12345, email: 'test@example.com', name: 'Test user name' },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
})
