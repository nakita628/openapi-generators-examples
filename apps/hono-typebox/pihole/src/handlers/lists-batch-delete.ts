import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listsBatchDeleteHandler = new Hono().post(
  '/lists:batchDelete',
  tbValidator(
    'json',
    Type.Array(
      Type.Object({
        item: Type.Optional(Type.String({ description: 'group name' })),
        type: Type.Optional(
          Type.Union([Type.Literal('allow'), Type.Literal('block')], {
            description: 'Type of list',
          }),
        ),
      }),
      {
        examples: [
          [
            { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
            { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
          ],
        ],
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
