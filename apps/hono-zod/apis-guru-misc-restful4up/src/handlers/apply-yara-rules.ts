import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const applyYaraRulesHandler = new Hono().post(
  '/apply-yara-rules',
  sValidator(
    'form',
    z.object({
      file: z.file().meta({ description: 'file' }),
      is_unpacking_required: z.enum(['true', 'false']).exactOptional(),
      rules: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.string().meta({ description: 'Rule as BASE-64 encoded string' }))
          .min(1)
          .max(10),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
