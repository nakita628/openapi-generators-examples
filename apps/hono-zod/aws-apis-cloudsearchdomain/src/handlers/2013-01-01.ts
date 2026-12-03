import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const _20130101Handler = new Hono()
  .get(
    '/2013-01-01/search#format=sdk&pretty=true&q',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        facet: z.string().exactOptional(),
        fq: z.string().exactOptional(),
        highlight: z.string().exactOptional(),
        partial: z.stringbool().exactOptional(),
        q: z.string(),
        'q.options': z.string().exactOptional(),
        'q.parser': z.enum(['simple', 'structured', 'lucene', 'dismax']).exactOptional(),
        return: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        stats: z.string().exactOptional(),
        format: z.literal('sdk'),
        pretty: z.literal('true'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2013-01-01/suggest#format=sdk&pretty=true&q&suggester',
    sValidator(
      'query',
      z.object({
        q: z.string(),
        suggester: z.string(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.literal('sdk'),
        pretty: z.literal('true'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2013-01-01/documents/batch#format=sdk&Content-Type',
    sValidator('query', z.object({ format: z.literal('sdk') })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'content-type': z.enum(['application/json', 'application/xml']),
      }),
    ),
    sValidator(
      'json',
      z.object({
        documents: z
          .string()
          .meta({ description: 'A batch of documents formatted in JSON or HTML.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
