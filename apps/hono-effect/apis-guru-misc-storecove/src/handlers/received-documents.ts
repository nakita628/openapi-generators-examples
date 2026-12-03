import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { ReceivedDocumentCreateSchema } from '../components'

export const receivedDocumentsHandler = new Hono()
  .post(
    '/received_documents',
    sValidator('json', Schema.toStandardSchemaV1(ReceivedDocumentCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/received_documents/:guid/:format',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ guid: Schema.String.check(Schema.isUUID()), format: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          syntax: Schema.Literals(['json', 'original']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
