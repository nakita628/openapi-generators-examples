import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const facilitiesHandler = new Hono()
  .get(
    '/facilities',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        zip: z.string().exactOptional(),
        state: z.string().exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        long: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        'bbox[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.float32(),
                ),
              )
              .length(4),
          )
          .exactOptional(),
        visn: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        type: z.enum(['health', 'cemetery', 'benefits', 'vet_center']).exactOptional(),
        'services[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        mobile: z.stringbool().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/facilities/all',
    sValidator(
      'header',
      z.object({
        accept: z.enum(['application/geo+json', 'application/vnd.geo+json', 'text/csv']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/facilities/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
