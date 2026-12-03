import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ElmSchema, ResponseFormatSchema } from '../components'

export const lawDataHandler = new Hono().get(
  '/law_data/:law_id_or_num_or_revision_id',
  sValidator('param', z.object({ law_id_or_num_or_revision_id: z.string() })),
  sValidator(
    'query',
    z.object({
      law_full_text_format: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          ResponseFormatSchema.nullable().default(null),
        )
        .exactOptional(),
      asof: z.iso.date().exactOptional(),
      elm: ElmSchema.exactOptional(),
      json_format: z.enum(['full', 'light']).nullable().exactOptional(),
      omit_amendment_suppl_provision: z.stringbool().exactOptional(),
      include_attached_file_content: z.stringbool().exactOptional(),
      response_format: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          ResponseFormatSchema.nullable().default(null),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
