import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  GenerateRequestSchema,
  ChatRequestSchema,
  EmbedRequestSchema,
  CreateRequestSchema,
  CopyRequestSchema,
  DeleteRequestSchema,
  PullRequestSchema,
  PushRequestSchema,
  ShowRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/generate',
    sValidator('json', Schema.toStandardSchemaV1(GenerateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/chat', sValidator('json', Schema.toStandardSchemaV1(ChatRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post('/api/embed', sValidator('json', Schema.toStandardSchemaV1(EmbedRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get('/api/tags', (c) => { throw new Error('Not implemented') })
  .get('/api/ps', (c) => { throw new Error('Not implemented') })
  .post('/api/show', sValidator('json', Schema.toStandardSchemaV1(ShowRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/create',
    sValidator('json', Schema.toStandardSchemaV1(CreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/blobs/:digest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ digest: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/blobs/:digest',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ digest: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/copy', sValidator('json', Schema.toStandardSchemaV1(CopyRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post('/api/pull', sValidator('json', Schema.toStandardSchemaV1(PullRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post('/api/push', sValidator('json', Schema.toStandardSchemaV1(PushRequestSchema)), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/delete',
    sValidator('json', Schema.toStandardSchemaV1(DeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/usage',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          range: Schema.Literals(['24h', '7d', '30d']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('7d')),
          ),
          scope: Schema.Literals(['self', 'team']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('self')),
          ),
          group_by: Schema.optionalKey(Schema.Literal('model')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/balance', (c) => { throw new Error('Not implemented') })
