import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WritePrecisionSchema } from '../components'

export const writeHandler = new Hono().post(
  '/write',
  sValidator(
    'query',
    v.object({
      org: v.pipe(v.string(), v.description('The organization name or ID.')),
      orgID: v.optional(v.string()),
      bucket: v.pipe(v.string(), v.description('The bucket name or ID.')),
      precision: v.optional(WritePrecisionSchema),
    }),
  ),
  sValidator(
    'header',
    v.object({
      'zap-trace-span': v.optional(v.string()),
      'content-encoding': v.pipe(
        v.optional(v.picklist(['gzip', 'identity']), 'identity'),
        v.description(
          'Content coding.\nUse `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
        ),
      ),
      'content-type': v.pipe(
        v.optional(
          v.picklist(['text/plain', 'text/plain; charset=utf-8']),
          'text/plain; charset=utf-8',
        ),
        v.description(
          '`text/plain` is the content type for line protocol. `UTF-8` is the default character set.\n',
        ),
      ),
      'content-length': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The length in decimal number of octets.'),
        ),
      ),
      accept: v.pipe(
        v.optional(v.literal('application/json'), 'application/json'),
        v.description('Error content type.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
