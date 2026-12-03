import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/clips',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Struct({})),
          page: Schema.optionalKey(Schema.Struct({})),
          sort: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              '-created_at',
              'original_created_at',
              '-original_created_at',
              'name',
              '-name',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/clips',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            attributes: Schema.Struct({
              end_time: Schema.Number.annotate({ jsonSchemaExamples: [12.3] }),
              media_id: Schema.String.annotate({
                jsonSchemaExamples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'],
              }),
              name: Schema.String.annotate({ jsonSchemaExamples: ['Example New Clip'] }),
              start_time: Schema.Number.annotate({ jsonSchemaExamples: [10.1] }),
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/clips/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/clips/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            attributes: Schema.Struct({
              end_time: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12.3] })),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Example Clip'] }),
              ),
              start_time: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [10.1] }),
              ),
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/clips/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/direct_uploads', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/medias',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Struct({})),
          page: Schema.optionalKey(Schema.Struct({})),
          sort: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              '-created_at',
              'original_created_at',
              '-original_created_at',
              'name',
              '-name',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/medias',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            attributes: Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Video description'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Video name'] }),
              ),
              source_url: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
                  ],
                }),
              ),
              upload_id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
                  ],
                }),
              ),
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/medias/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/medias/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            attributes: Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'Writing by Sam Denby; Research by Sam Denby and Tristan Purdy',
                  ],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Why Electric Planes are Inevitably Coming'],
                }),
              ),
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/medias/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhook_subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Struct({})),
          sort: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              '-created_at',
              'original_created_at',
              '-original_created_at',
              'name',
              '-name',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/webhook_subscriptions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            attributes: Schema.Struct({
              subscribed_events: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  jsonSchemaExamples: [['media.processing_finished']],
                }),
              ),
              url: Schema.String.annotate({
                jsonSchemaExamples: ['https://example.com/contentgroove_webhooks/12345'],
              }),
            }),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/webhook_subscriptions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/webhook_subscriptions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
