import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const _20130101Handler = new Hono()
  .get(
    '/2013-01-01/search#format=sdk&pretty=true&q',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        expr: v.optional(v.string()),
        facet: v.optional(v.string()),
        fq: v.optional(v.string()),
        highlight: v.optional(v.string()),
        partial: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        q: v.string(),
        'q.options': v.optional(v.string()),
        'q.parser': v.optional(v.picklist(['simple', 'structured', 'lucene', 'dismax'])),
        return: v.optional(v.string()),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        stats: v.optional(v.string()),
        format: v.literal('sdk'),
        pretty: v.literal('true'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2013-01-01/suggest#format=sdk&pretty=true&q&suggester',
    sValidator(
      'query',
      v.object({
        q: v.string(),
        suggester: v.string(),
        size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.literal('sdk'),
        pretty: v.literal('true'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2013-01-01/documents/batch#format=sdk&Content-Type',
    sValidator('query', v.object({ format: v.literal('sdk') })),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'content-type': v.picklist(['application/json', 'application/xml']),
      }),
    ),
    sValidator(
      'json',
      v.object({
        documents: v.pipe(
          v.string(),
          v.description('A batch of documents formatted in JSON or HTML.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
