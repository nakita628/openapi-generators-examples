import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const issueHandler = new Hono()
  .get(
    '/issue',
    sValidator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        sort: z.enum(['added', 'modified']).default('added').exactOptional(),
        filter: z.enum(['all', 'open', 'resolved']).default('open').exactOptional(),
        requestedBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [1] }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue',
    sValidator(
      'json',
      z.object({
        issueType: z.number().exactOptional(),
        message: z.string().exactOptional(),
        mediaId: z.number().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/issue/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/issue/:issueId',
    sValidator(
      'param',
      z.object({
        issueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/issue/:issueId', sValidator('param', z.object({ issueId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/issue/:issueId/comment',
    sValidator(
      'param',
      z.object({
        issueId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator('json', z.object({ message: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue/:issueId/:status',
    sValidator(
      'param',
      z.object({
        issueId: z.string().meta({ examples: ['1'] }),
        status: z.enum(['open', 'resolved']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
