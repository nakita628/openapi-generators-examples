import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BearerHeaderSecurityScheme = {
  description: 'Generate an API key in settings -> api keys',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const getApiV1ClipsHandler = defineHandler({
  query: z.object({
    filter: z.object({}).exactOptional(),
    page: z.object({}).exactOptional(),
    sort: z
      .enum([
        'created_at',
        '-created_at',
        'original_created_at',
        '-original_created_at',
        'name',
        '-name',
      ])
      .exactOptional(),
  }),
})

export const postApiV1ClipsHandler = defineHandler({
  json: z.object({
    data: z.object({
      attributes: z.object({
        end_time: z.number().meta({ examples: [12.3] }),
        media_id: z.string().meta({ examples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'] }),
        name: z.string().meta({ examples: ['Example New Clip'] }),
        start_time: z.number().meta({ examples: [10.1] }),
      }),
    }),
  }),
})

export const getApiV1ClipsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const putApiV1ClipsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    data: z.object({
      attributes: z.object({
        end_time: z
          .number()
          .meta({ examples: [12.3] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Example Clip'] })
          .exactOptional(),
        start_time: z
          .number()
          .meta({ examples: [10.1] })
          .exactOptional(),
      }),
    }),
  }),
})

export const deleteApiV1ClipsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getApiV1DirectUploadsHandler = defineHandler({})

export const getApiV1MediasHandler = defineHandler({
  query: z.object({
    filter: z.object({}).exactOptional(),
    page: z.object({}).exactOptional(),
    sort: z
      .enum([
        'created_at',
        '-created_at',
        'original_created_at',
        '-original_created_at',
        'name',
        '-name',
      ])
      .exactOptional(),
  }),
})

export const postApiV1MediasHandler = defineHandler({
  json: z.object({
    data: z.object({
      attributes: z.object({
        description: z
          .string()
          .meta({ examples: ['Video description'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Video name'] })
          .exactOptional(),
        source_url: z
          .string()
          .meta({
            examples: [
              '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
            ],
          })
          .exactOptional(),
        upload_id: z
          .string()
          .meta({
            examples: [
              '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
            ],
          })
          .exactOptional(),
      }),
    }),
  }),
})

export const getApiV1MediasIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const putApiV1MediasIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    data: z.object({
      attributes: z.object({
        description: z
          .string()
          .meta({ examples: ['Writing by Sam Denby; Research by Sam Denby and Tristan Purdy'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Why Electric Planes are Inevitably Coming'] })
          .exactOptional(),
      }),
    }),
  }),
})

export const deleteApiV1MediasIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getApiV1WebhookSubscriptionsHandler = defineHandler({
  query: z.object({
    filter: z.object({}).exactOptional(),
    sort: z
      .enum([
        'created_at',
        '-created_at',
        'original_created_at',
        '-original_created_at',
        'name',
        '-name',
      ])
      .exactOptional(),
  }),
})

export const postApiV1WebhookSubscriptionsHandler = defineHandler({
  json: z.object({
    data: z.object({
      attributes: z.object({
        subscribed_events: z
          .array(z.any())
          .meta({ examples: [['media.processing_finished']] })
          .exactOptional(),
        url: z.string().meta({ examples: ['https://example.com/contentgroove_webhooks/12345'] }),
      }),
    }),
  }),
})

export const getApiV1WebhookSubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const deleteApiV1WebhookSubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})
