import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const listsBatchDeleteHandler = new Hono().post(
  '/lists:batchDelete',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.Struct({
          item: Schema.optionalKey(Schema.String.annotate({ description: 'group name' })),
          type: Schema.optionalKey(
            Schema.Literals(['allow', 'block']).annotate({ description: 'Type of list' }),
          ),
        }),
      ).annotate({
        jsonSchemaExamples: [
          [
            { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
            { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
          ],
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
