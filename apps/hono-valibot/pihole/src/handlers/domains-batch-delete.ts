import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const domainsBatchDeleteHandler = new Hono().post(
  '/domains:batchDelete',
  sValidator(
    'json',
    v.array(
      v.object({
        item: v.pipe(
          v.string(),
          v.description('Domain to delete'),
          v.metadata({ examples: ['example.com'] }),
        ),
        type: v.pipe(
          v.picklist(['allow', 'deny']),
          v.description('Type of domain to delete'),
          v.metadata({ examples: ['allow'] }),
        ),
        kind: v.pipe(
          v.picklist(['exact', 'regex']),
          v.description('Kind of domain to delete'),
          v.metadata({ examples: ['exact'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
