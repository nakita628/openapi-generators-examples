import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ElmSchema, ResponseFormatSchema } from '../components'

export const lawDataHandler = new Hono().get(
  '/law_data/:law_id_or_num_or_revision_id',
  sValidator('param', v.object({ law_id_or_num_or_revision_id: v.string() })),
  sValidator(
    'query',
    v.object({
      law_full_text_format: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(ResponseFormatSchema),
        ),
        null,
      ),
      asof: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      elm: v.optional(ElmSchema),
      json_format: v.optional(v.nullable(v.picklist(['full', 'light']))),
      omit_amendment_suppl_provision: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      include_attached_file_content: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      response_format: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(ResponseFormatSchema),
        ),
        null,
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
