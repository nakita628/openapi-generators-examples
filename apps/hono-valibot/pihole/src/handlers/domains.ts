import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const domainsHandler = new Hono()
  .get(
    '/domains/:type/:kind/:domain',
    sValidator('param', v.object({ domain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:type/:kind/:domain',
    sValidator('param', v.object({ domain: v.string() })),
    sValidator(
      'json',
      v.intersect([
        v.intersect([
          v.partial(
            v.object({
              type: v.pipe(
                v.picklist(['allow', 'deny']),
                v.description('String specifying domain type'),
                v.metadata({ examples: ['allow'] }),
              ),
            }),
          ),
          v.partial(
            v.object({
              kind: v.pipe(
                v.picklist(['exact', 'regex']),
                v.description('String specifying domain kind'),
                v.metadata({ examples: ['exact'] }),
              ),
            }),
          ),
          v.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1),
          v.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2),
          v.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3),
        ]),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:type/:kind/:domain',
    sValidator('param', v.object({ domain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type/:kind',
    sValidator('param', v.object({ kind: v.picklist(['exact', 'regex']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:type/:kind',
    sValidator('param', v.object({ kind: v.picklist(['exact', 'regex']) })),
    sValidator(
      'json',
      v.intersect([
        v.partial(
          v.object({
            domain: v.union([
              v.pipe(
                v.string(),
                v.description('Domain'),
                v.metadata({ examples: ['testdomain.com'] }),
              ),
              v.pipe(
                v.array(v.string()),
                v.description('array of domains'),
                v.metadata({ examples: [['testdomain.com', 'otherdomain.de']] }),
              ),
            ]),
          }),
        ),
        v.object({
          comment: v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('User-provided free-text comment for this domain'),
            v.metadata({ examples: ['Some comment describing this domain'] }),
          ),
        }),
        v.partial(
          v.object({
            groups: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description('Array of group IDs'),
            ),
          }),
        ),
        v.object({
          enabled: v.pipe(v.optional(v.boolean(), true), v.description('Status of domain')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type',
    sValidator('param', v.object({ type: v.picklist(['allow', 'deny']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/domains', (c) => { throw new Error('Not implemented') })
