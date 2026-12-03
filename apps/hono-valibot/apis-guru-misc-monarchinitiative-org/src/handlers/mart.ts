import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const martHandler = new Hono()
  .get(
    '/mart/case/:object_category/:taxon',
    sValidator('param', v.object({ taxon: v.string(), object_category: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          slim: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/disease/:object_category/:taxon',
    sValidator('param', v.object({ taxon: v.string(), object_category: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          slim: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/gene/:object_category/:taxon',
    sValidator('param', v.object({ taxon: v.string(), object_category: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          slim: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/ortholog/:taxon1/:taxon2',
    sValidator('param', v.object({ taxon2: v.string(), taxon1: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mart/paralog/:taxon1/:taxon2',
    sValidator('param', v.object({ taxon2: v.string(), taxon1: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
