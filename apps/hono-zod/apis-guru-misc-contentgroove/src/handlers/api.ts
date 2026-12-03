import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/clips',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clips',
    sValidator(
      'json',
      z.object({
        data: z.object({
          attributes: z.object({
            end_time: z.number().meta({ examples: [12.3] }),
            media_id: z.string().meta({ examples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'] }),
            name: z.string().meta({ examples: ['Example New Clip'] }),
            start_time: z.number().meta({ examples: [10.1] }),
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/clips/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/clips/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/clips/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/direct_uploads', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/medias',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/medias',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/medias/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/medias/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/medias/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/webhook_subscriptions',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhook_subscriptions',
    sValidator(
      'json',
      z.object({
        data: z.object({
          attributes: z.object({
            subscribed_events: z
              .array(z.any())
              .meta({ examples: [['media.processing_finished']] })
              .exactOptional(),
            url: z
              .string()
              .meta({ examples: ['https://example.com/contentgroove_webhooks/12345'] }),
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhook_subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhook_subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
