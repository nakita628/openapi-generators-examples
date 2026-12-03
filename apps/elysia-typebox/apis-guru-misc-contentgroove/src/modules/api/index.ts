import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/clips', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ClipsQuery,
    response: { 200: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'list clips',
      operationId: 'getApiV1Clips',
      security: [{ BearerHeader: [] }],
    },
  })
  .post('/api/v1/clips', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1ClipsBody,
    response: { 200: t.Void(), 401: t.Void(), 402: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'create clip',
      operationId: 'postApiV1Clips',
      security: [{ BearerHeader: [] }],
    },
  })
  .get('/api/v1/clips/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1ClipsByIdParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'show clip',
      operationId: 'getApiV1ClipsById',
      security: [{ BearerHeader: [] }],
    },
  })
  .put('/api/v1/clips/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ClipsByIdParams,
    body: ApiModel.putApiV1ClipsByIdBody,
    response: { 200: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'update clip',
      operationId: 'putApiV1ClipsById',
      security: [{ BearerHeader: [] }],
    },
  })
  .delete('/api/v1/clips/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ClipsByIdParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'delete clip',
      operationId: 'deleteApiV1ClipsById',
      security: [{ BearerHeader: [] }],
    },
  })
  .get('/api/v1/direct_uploads', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'prepare presigned upload url',
      operationId: 'getApiV1Direct_uploads',
      security: [{ BearerHeader: [] }],
    },
  })
  .get('/api/v1/medias', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1MediasQuery,
    response: { 200: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'list medias',
      operationId: 'getApiV1Medias',
      security: [{ BearerHeader: [] }],
    },
  })
  .post('/api/v1/medias', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1MediasBody,
    response: { 200: t.Void(), 401: t.Void(), 402: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'create media',
      operationId: 'postApiV1Medias',
      callbacks: {
        'media.processing_finished': {
          'Provided URL in /webhook_subscriptions': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: {
                      properties: {
                        event: { example: 'media.processing_finished', type: 'string' },
                        payload: {
                          properties: {
                            data: {
                              properties: {
                                attributes: {
                                  properties: {
                                    created_at: {
                                      example: '2022-10-14T21:23:42.659Z',
                                      type: 'string',
                                    },
                                    description: {
                                      example:
                                        "Enos was the second chimpanzee launched into space by NASA. He was the first and only chimpanzee, and third hominid after cosmonauts Yuri Gagarin and Gherman Titov, to achieve Earth orbit. Enos's flight occurred on November 29, 1961. More details: https://en.wikipedia.org/wiki/Enos_(chimpanzee)",
                                      type: 'string',
                                    },
                                    external_id: { example: '1', type: 'string' },
                                    has_fetch_error: { example: false, type: 'boolean' },
                                    is_processing: { example: false, type: 'boolean' },
                                    name: { example: 'Chimp Into Space', type: 'string' },
                                    original_created_at: {
                                      example: '2022-10-14T21:23:42.659Z',
                                      type: 'string',
                                    },
                                    processing_started_at: {
                                      example: '2022-10-14T21:23:42.628Z',
                                      type: 'string',
                                    },
                                    source_created_at: {
                                      example: '2022-10-14T21:23:42.659Z',
                                      type: 'string',
                                    },
                                    source_file_content_type: {
                                      example: 'video/mp4',
                                      type: 'string',
                                    },
                                    source_file_duration: { example: '98.865532', type: 'number' },
                                    source_file_height: { example: 280, type: 'number' },
                                    source_file_preview_image_url: {
                                      example: 'https://www.example.com/path-to-image',
                                      type: 'string',
                                    },
                                    source_file_width: { example: 320, type: 'number' },
                                    source_url: {
                                      example: 'https://archive.org/download/SF143/SF143_512kb.mp4',
                                      type: 'string',
                                    },
                                  },
                                  type: 'object',
                                },
                                id: {
                                  example: '9b9a2e82-5b47-4f59-831d-4c239824b983',
                                  type: 'string',
                                },
                                relationships: {
                                  properties: {
                                    clips: {
                                      properties: {
                                        data: {
                                          items: {
                                            properties: {
                                              id: {
                                                example: '9b9a2e82-5b47-4f59-831d-4c239824b983',
                                                type: 'string',
                                              },
                                              type: { example: 'clips', type: 'string' },
                                            },
                                          },
                                          type: 'array',
                                        },
                                      },
                                      type: 'object',
                                    },
                                  },
                                  type: 'object',
                                },
                                transcription: {
                                  properties: {
                                    data: {
                                      properties: {
                                        id: {
                                          example: '9b9a2e82-5b47-4f59-831d-4c239824b983',
                                          type: 'string',
                                        },
                                        type: { example: 'transcriptions', type: 'string' },
                                      },
                                      type: 'object',
                                    },
                                  },
                                  type: 'object',
                                },
                                type: { example: 'medias', type: 'string' },
                              },
                              type: 'object',
                            },
                            included: {
                              items: {
                                oneOf: [
                                  {
                                    properties: {
                                      attributes: {
                                        properties: {
                                          created_at: {
                                            example: '2022-10-14T21:23:42.628Z',
                                            type: 'string',
                                          },
                                          end_char: { example: 1303, type: 'string' },
                                          end_time: { example: '96.63', type: 'number' },
                                          external_id: { example: '1', type: 'string' },
                                          media_file_content_type: {
                                            example: 'video/mp4',
                                            type: 'string',
                                          },
                                          media_file_duration: {
                                            example: 38.938939,
                                            type: 'number',
                                          },
                                          media_file_height: { example: 240, type: 'number' },
                                          media_file_preview_image_url: {
                                            example: 'https://www.example.com/path-to-image',
                                            type: 'string',
                                          },
                                          media_file_url: {
                                            example: 'https://www.example.com/path-to-video',
                                            type: 'string',
                                          },
                                          media_file_width: { example: 320, type: 'number' },
                                          name: {
                                            example:
                                              'john h. glenn, kindly air force base hospital',
                                            type: 'string',
                                          },
                                          rank: { example: 0, type: 'integer' },
                                          start_char: { example: 737, type: 'integer' },
                                          start_time: { example: '57.71', type: 'number' },
                                          text: {
                                            example:
                                              'He landed in the sea south of Bermuda and has brought to the islands for quick medical checks before he is taken back to Cape Canaveral for a thorough examination. Scientists are related at the condition of both chimp and capsule. They came through the test in a manner that brings a man flight closer to reality for the U. S. Space team at Kindly Air Force Base Hospital, Enos appears sound, if not happy to examining doctors. He performed his task well, not missing a trick in the complex series of work assignments next in orbit, Lieutenant Colonel John H. Glenn.',
                                            type: 'string',
                                          },
                                        },
                                        type: 'object',
                                      },
                                      id: {
                                        example: '9b9a2e82-5b47-4f59-831d-4c239824b983',
                                        type: 'string',
                                      },
                                      relationships: {
                                        properties: {
                                          media: {
                                            properties: {
                                              data: {
                                                properties: {
                                                  id: {
                                                    example: '9b9a2e82-5b47-4f59-831d-4c239824b983',
                                                    type: 'string',
                                                  },
                                                  type: { example: 'medias', type: 'string' },
                                                },
                                                type: 'object',
                                              },
                                            },
                                            type: 'object',
                                          },
                                        },
                                        type: 'object',
                                      },
                                      type: { example: 'clips', type: 'string' },
                                    },
                                  },
                                  {
                                    properties: {
                                      attributes: {
                                        properties: {
                                          text: {
                                            example:
                                              'He landed in the sea south of Bermuda and has brought to the islands for quick medical checks before he is taken back to Cape Canaveral for a thorough examination. Scientists are related at the condition of both chimp and capsule. They came through the test in a manner that brings a man flight closer to reality for the U. S. Space team at Kindly Air Force Base Hospital, Enos appears sound, if not happy to examining doctors. He performed his task well, not missing a trick in the complex series of work assignments next in orbit, Lieutenant Colonel John H. Glenn.',
                                            type: 'string',
                                          },
                                        },
                                        type: 'object',
                                      },
                                      id: {
                                        example: '9b9a2e82-5b47-4f59-831d-4c239824b983',
                                        type: 'string',
                                      },
                                      relationships: { properties: {}, type: 'object' },
                                      type: { example: 'transcriptions', type: 'string' },
                                    },
                                  },
                                ],
                              },
                              type: 'array',
                            },
                          },
                          type: 'object',
                        },
                      },
                      type: 'object',
                    },
                  },
                },
              },
              responses: { '200': { description: 'successful' } },
              security: [],
              summary: 'The webhook that is sent after the media is finished processing',
            },
          },
        },
      },
      security: [{ BearerHeader: [] }],
    },
  })
  .get('/api/v1/medias/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1MediasByIdParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'show media',
      operationId: 'getApiV1MediasById',
      security: [{ BearerHeader: [] }],
    },
  })
  .put('/api/v1/medias/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1MediasByIdParams,
    body: ApiModel.putApiV1MediasByIdBody,
    response: { 200: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'update media',
      operationId: 'putApiV1MediasById',
      security: [{ BearerHeader: [] }],
    },
  })
  .delete('/api/v1/medias/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1MediasByIdParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'delete media',
      operationId: 'deleteApiV1MediasById',
      security: [{ BearerHeader: [] }],
    },
  })
  .get('/api/v1/webhook_subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1Webhook_subscriptionsQuery,
    response: { 200: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'list webhook subscriptions',
      operationId: 'getApiV1Webhook_subscriptions',
      security: [{ BearerHeader: [] }],
    },
  })
  .post('/api/v1/webhook_subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1Webhook_subscriptionsBody,
    response: { 200: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'create webhook subscription',
      operationId: 'postApiV1Webhook_subscriptions',
      security: [{ BearerHeader: [] }],
    },
  })
  .get('/api/v1/webhook_subscriptions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1Webhook_subscriptionsByIdParams,
    response: { 200: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'show webhook subscription',
      operationId: 'getApiV1Webhook_subscriptionsById',
      security: [{ BearerHeader: [] }],
    },
  })
  .delete('/api/v1/webhook_subscriptions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1Webhook_subscriptionsByIdParams,
    response: { 204: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: [],
      summary: 'delete webhook subscription',
      operationId: 'deleteApiV1Webhook_subscriptionsById',
      security: [{ BearerHeader: [] }],
    },
  })
