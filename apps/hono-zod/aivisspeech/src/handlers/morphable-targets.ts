import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const morphableTargetsHandler = new Hono().post(
  '/morphable_targets',
  sValidator(
    'query',
    z.object({
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  ),
  sValidator('json', z.array(z.int())),
  (c) => { throw new Error('Not implemented') },
)
