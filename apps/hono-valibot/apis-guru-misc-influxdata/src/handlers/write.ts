import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WritePrecisionSchema } from '../components'

export const writeHandler = new Hono().post(
  '/write',
  sValidator(
    'query',
    v.object({
      org: v.pipe(
        v.string(),
        v.description('All points within batch are written to this organization.'),
      ),
      orgID: v.optional(v.string()),
      bucket: v.pipe(
        v.string(),
        v.description('All points within batch are written to this bucket.'),
      ),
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
          'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
        ),
      ),
      'content-type': v.pipe(
        v.optional(
          v.picklist(['text/plain', 'text/plain; charset=utf-8', 'application/vnd.influx.arrow']),
          'text/plain; charset=utf-8',
        ),
        v.description(
          'Text/plain specifies the text line protocol; charset is assumed to be utf-8.',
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
        v.description('The return format for errors.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
