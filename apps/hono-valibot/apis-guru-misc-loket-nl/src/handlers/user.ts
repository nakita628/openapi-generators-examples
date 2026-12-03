import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userHandler = new Hono()
  .get(
    '/user',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/filtersettings/:employerId',
    sValidator('param', v.object({ employerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/filtersettings/:employerId',
    sValidator('param', v.object({ employerId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/photo',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/photo',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/photo',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
