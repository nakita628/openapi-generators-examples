import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listsHandler = new Hono()
  .get('/lists/:list', sValidator('param', v.object({ list: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/lists/:list',
    sValidator(
      'json',
      v.intersect([
        v.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1),
        v.partial(
          v.object({
            type: v.pipe(
              v.picklist(['allow', 'block']),
              v.description('Type of list'),
              v.metadata({ examples: ['block'] }),
            ),
          }),
        ),
        v.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
        v.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/lists/:list', (c) => { throw new Error('Not implemented') })
  .get(
    '/lists',
    sValidator('query', v.partial(v.object({ type: v.picklist(['allow', 'block']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    sValidator('query', v.object({ type: v.picklist(['allow', 'block']) })),
    sValidator(
      'json',
      v.intersect([
        v.partial(
          v.object({
            address: v.union([
              v.pipe(
                v.string(),
                v.description('Address of the list'),
                v.metadata({ examples: ['https://hosts-file.net/ad_servers.txt'] }),
              ),
              v.pipe(
                v.array(v.string()),
                v.description('array of list addresses'),
                v.metadata({ examples: [['https://hosts-file.net/ad_servers.txt']] }),
              ),
            ]),
          }),
        ),
        v.object({
          comment: v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('User-provided free-text comment for this list'),
            v.metadata({ examples: ['Some comment for this list'] }),
          ),
        }),
        v.object({
          groups: v.pipe(
            v.optional(v.array(v.pipe(v.number(), v.integer())), [0]),
            v.description('Array of group IDs'),
          ),
        }),
        v.object({
          enabled: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Status of domain'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
