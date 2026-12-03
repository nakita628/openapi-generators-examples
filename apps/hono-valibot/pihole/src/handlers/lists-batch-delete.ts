import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listsBatchDeleteHandler = new Hono().post(
  '/lists:batchDelete',
  sValidator(
    'json',
    v.pipe(
      v.array(
        v.partial(
          v.object({
            item: v.pipe(v.string(), v.description('group name')),
            type: v.pipe(v.picklist(['allow', 'block']), v.description('Type of list')),
          }),
        ),
      ),
      v.metadata({
        examples: [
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
