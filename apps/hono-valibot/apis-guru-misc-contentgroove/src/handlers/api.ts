import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/clips',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clips',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/clips/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/clips/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/clips/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/direct_uploads', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/medias',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/medias',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/medias/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/medias/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/medias/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/webhook_subscriptions',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhook_subscriptions',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhook_subscriptions/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhook_subscriptions/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
