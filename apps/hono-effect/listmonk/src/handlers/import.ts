import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const importHandler = new Hono()
  .get('/import/subscribers', (c) => { throw new Error('Not implemented') })
  .post(
    '/import/subscribers',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
              jsonSchemaExamples: [
                '{"mode":"subscribe", "subscription_status":"confirmed", "delim":",", "lists":[1, 2], "overwrite": true}',
              ],
            }),
          ),
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'File for upload.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/import/subscribers', (c) => { throw new Error('Not implemented') })
  .get('/import/subscribers/logs', (c) => { throw new Error('Not implemented') })
