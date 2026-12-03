import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const importHandler = new Hono()
  .get('/import/subscribers', (c) => { throw new Error('Not implemented') })
  .post(
    '/import/subscribers',
    tbValidator(
      'form',
      Type.Object({
        params: Type.Optional(
          Type.String({
            description:
              'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
            examples: [
              '{"mode":"subscribe", "subscription_status":"confirmed", "delim":",", "lists":[1, 2], "overwrite": true}',
            ],
          }),
        ),
        file: Type.Optional(Type.String({ description: 'File for upload.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/import/subscribers', (c) => { throw new Error('Not implemented') })
  .get('/import/subscribers/logs', (c) => { throw new Error('Not implemented') })
