import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BearerHeaderSecurityScheme = {
  description: 'Generate an API key in settings -> api keys',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const getApiV1ClipsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.object({}),
      page: v.object({}),
      sort: v.picklist([
        'created_at',
        '-created_at',
        'original_created_at',
        '-original_created_at',
        'name',
        '-name',
      ]),
    }),
  ),
})

export const postApiV1ClipsHandler = defineHandler({
  json: v.object({
    data: v.object({
      attributes: v.object({
        end_time: v.pipe(v.number(), v.metadata({ examples: [12.3] })),
        media_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['Example New Clip'] })),
        start_time: v.pipe(v.number(), v.metadata({ examples: [10.1] })),
      }),
    }),
  }),
})

export const getApiV1ClipsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const putApiV1ClipsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    data: v.object({
      attributes: v.partial(
        v.object({
          end_time: v.pipe(v.number(), v.metadata({ examples: [12.3] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Example Clip'] })),
          start_time: v.pipe(v.number(), v.metadata({ examples: [10.1] })),
        }),
      ),
    }),
  }),
})

export const deleteApiV1ClipsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getApiV1DirectUploadsHandler = defineHandler({})

export const getApiV1MediasHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.object({}),
      page: v.object({}),
      sort: v.picklist([
        'created_at',
        '-created_at',
        'original_created_at',
        '-original_created_at',
        'name',
        '-name',
      ]),
    }),
  ),
})

export const postApiV1MediasHandler = defineHandler({
  json: v.object({
    data: v.object({
      attributes: v.partial(
        v.object({
          description: v.pipe(v.string(), v.metadata({ examples: ['Video description'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Video name'] })),
          source_url: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
              ],
            }),
          ),
          upload_id: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
              ],
            }),
          ),
        }),
      ),
    }),
  }),
})

export const getApiV1MediasIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const putApiV1MediasIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    data: v.object({
      attributes: v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.metadata({
              examples: ['Writing by Sam Denby; Research by Sam Denby and Tristan Purdy'],
            }),
          ),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Why Electric Planes are Inevitably Coming'] }),
          ),
        }),
      ),
    }),
  }),
})

export const deleteApiV1MediasIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getApiV1WebhookSubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.object({}),
      sort: v.picklist([
        'created_at',
        '-created_at',
        'original_created_at',
        '-original_created_at',
        'name',
        '-name',
      ]),
    }),
  ),
})

export const postApiV1WebhookSubscriptionsHandler = defineHandler({
  json: v.object({
    data: v.object({
      attributes: v.object({
        subscribed_events: v.optional(
          v.pipe(v.array(v.any()), v.metadata({ examples: [['media.processing_finished']] })),
        ),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://example.com/contentgroove_webhooks/12345'] }),
        ),
      }),
    }),
  }),
})

export const getApiV1WebhookSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const deleteApiV1WebhookSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})
