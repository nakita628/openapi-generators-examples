import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const importHandler = new Hono()
  .get('/import/subscribers', (c) => { throw new Error('Not implemented') })
  .post(
    '/import/subscribers',
    sValidator(
      'form',
      v.partial(
        v.object({
          params: v.pipe(
            v.string(),
            v.description(
              'JSON string containing import parameters for more detail https://listmonk.app/docs/apis/import/#params-json-string',
            ),
            v.metadata({
              examples: [
                '{"mode":"subscribe", "subscription_status":"confirmed", "delim":",", "lists":[1, 2], "overwrite": true}',
              ],
            }),
          ),
          file: v.pipe(v.file(), v.description('File for upload.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/import/subscribers', (c) => { throw new Error('Not implemented') })
  .get('/import/subscribers/logs', (c) => { throw new Error('Not implemented') })
