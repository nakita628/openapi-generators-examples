import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/clips',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.Object({})),
        page: Type.Optional(Type.Object({})),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('created_at'),
            Type.Literal('-created_at'),
            Type.Literal('original_created_at'),
            Type.Literal('-original_created_at'),
            Type.Literal('name'),
            Type.Literal('-name'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clips',
    tbValidator(
      'json',
      Type.Object({
        data: Type.Object({
          attributes: Type.Object({
            end_time: Type.Number({ examples: [12.3] }),
            media_id: Type.String({ examples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'] }),
            name: Type.String({ examples: ['Example New Clip'] }),
            start_time: Type.Number({ examples: [10.1] }),
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/clips/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/clips/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        data: Type.Object({
          attributes: Type.Object({
            end_time: Type.Optional(Type.Number({ examples: [12.3] })),
            name: Type.Optional(Type.String({ examples: ['Example Clip'] })),
            start_time: Type.Optional(Type.Number({ examples: [10.1] })),
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/clips/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/direct_uploads', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/medias',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.Object({})),
        page: Type.Optional(Type.Object({})),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('created_at'),
            Type.Literal('-created_at'),
            Type.Literal('original_created_at'),
            Type.Literal('-original_created_at'),
            Type.Literal('name'),
            Type.Literal('-name'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/medias',
    tbValidator(
      'json',
      Type.Object({
        data: Type.Object({
          attributes: Type.Object({
            description: Type.Optional(Type.String({ examples: ['Video description'] })),
            name: Type.Optional(Type.String({ examples: ['Video name'] })),
            source_url: Type.Optional(
              Type.String({
                examples: [
                  '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
                ],
              }),
            ),
            upload_id: Type.Optional(
              Type.String({
                examples: [
                  '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
                ],
              }),
            ),
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/medias/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/medias/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        data: Type.Object({
          attributes: Type.Object({
            description: Type.Optional(
              Type.String({
                examples: ['Writing by Sam Denby; Research by Sam Denby and Tristan Purdy'],
              }),
            ),
            name: Type.Optional(
              Type.String({ examples: ['Why Electric Planes are Inevitably Coming'] }),
            ),
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/medias/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/webhook_subscriptions',
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.Object({})),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('created_at'),
            Type.Literal('-created_at'),
            Type.Literal('original_created_at'),
            Type.Literal('-original_created_at'),
            Type.Literal('name'),
            Type.Literal('-name'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhook_subscriptions',
    tbValidator(
      'json',
      Type.Object({
        data: Type.Object({
          attributes: Type.Object({
            subscribed_events: Type.Optional(
              Type.Array(Type.Any(), { examples: [['media.processing_finished']] }),
            ),
            url: Type.String({ examples: ['https://example.com/contentgroove_webhooks/12345'] }),
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhook_subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhook_subscriptions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
