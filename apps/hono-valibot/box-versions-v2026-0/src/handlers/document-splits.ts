import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DocumentSplitCreateRequestSchema } from '../components'

export const documentSplitsHandler = new Hono()
  .get(
    '/document_splits',
    sValidator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/document_splits',
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    sValidator('json', DocumentSplitCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document_splits/:document_split_id',
    sValidator('param', v.object({ document_split_id: v.string() })),
    sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
