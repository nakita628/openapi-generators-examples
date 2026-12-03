import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BearerHeaderSecurityScheme = {
  description: 'Generate an API key in settings -> api keys',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const getApiV1ClipsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': type({}),
      'page?': type({}),
      'sort?':
        "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
    })['~standard'],
  },
})

export const postApiV1ClipsHandler = defineHandler({
  json: {
    '~standard': type({
      data: type({
        attributes: type({
          end_time: 'number',
          media_id: 'string',
          name: 'string',
          start_time: 'number',
        }),
      }),
    })['~standard'],
  },
})

export const getApiV1ClipsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putApiV1ClipsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      data: type({
        attributes: type({ 'end_time?': 'number', 'name?': 'string', 'start_time?': 'number' }),
      }),
    })['~standard'],
  },
})

export const deleteApiV1ClipsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1DirectUploadsHandler = defineHandler({})

export const getApiV1MediasHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': type({}),
      'page?': type({}),
      'sort?':
        "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
    })['~standard'],
  },
})

export const postApiV1MediasHandler = defineHandler({
  json: {
    '~standard': type({
      data: type({
        attributes: type({
          'description?': 'string',
          'name?': 'string',
          'source_url?': 'string',
          'upload_id?': 'string',
        }),
      }),
    })['~standard'],
  },
})

export const getApiV1MediasIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putApiV1MediasIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      data: type({ attributes: type({ 'description?': 'string', 'name?': 'string' }) }),
    })['~standard'],
  },
})

export const deleteApiV1MediasIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1WebhookSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': type({}),
      'sort?':
        "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
    })['~standard'],
  },
})

export const postApiV1WebhookSubscriptionsHandler = defineHandler({
  json: {
    '~standard': type({
      data: type({ attributes: type({ 'subscribed_events?': 'unknown[]', url: 'string' }) }),
    })['~standard'],
  },
})

export const getApiV1WebhookSubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const deleteApiV1WebhookSubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})
