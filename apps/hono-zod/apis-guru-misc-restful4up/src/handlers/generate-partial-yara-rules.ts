import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const generatePartialYaraRulesHandler = new Hono().post(
  '/generate-partial-yara-rules',
  sValidator(
    'form',
    z.object({
      file: z.file().meta({ description: 'file' }),
      is_unpacking_required: z.enum(['true', 'false']).exactOptional(),
      minimum_string_length: z.string().exactOptional(),
      strings_to_ignore: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(0).max(1000),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
