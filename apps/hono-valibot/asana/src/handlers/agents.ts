import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const agentsHandler = new Hono().get(
  '/agents/:agent_gid',
  sValidator('param', v.object({ agent_gid: v.string() })),
  sValidator(
    'query',
    v.partial(
      v.object({
        opt_pretty: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        opt_fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'behavior_guidance',
              'description',
              'name',
              'photo',
              'photo.image_1024x1024',
              'photo.image_128x128',
              'photo.image_21x21',
              'photo.image_27x27',
              'photo.image_36x36',
              'photo.image_60x60',
              'resource_subtype',
              'workspace',
            ]),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
