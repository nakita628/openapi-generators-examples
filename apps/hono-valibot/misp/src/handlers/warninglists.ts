import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WarninglistIdSchema } from '../components'

export const warninglistsHandler = new Hono()
  .get('/warninglists', (c) => { throw new Error('Not implemented') })
  .post(
    '/warninglists',
    sValidator(
      'form',
      v.partial(
        v.object({
          value: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search term to be used to match warninglists name, description or type.',
            ),
          ),
          enabled: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/toggleEnable',
    sValidator(
      'form',
      v.partial(
        v.object({
          id: v.union([
            WarninglistIdSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(WarninglistIdSchema),
            ),
          ]),
          name: v.union([
            v.pipe(v.string(), v.metadata({ examples: ['%search term%'] })),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: ['%search term%'] }))),
            ),
          ]),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/warninglists/view/:warninglistId',
    sValidator('param', v.object({ warninglistId: WarninglistIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/checkValue',
    sValidator('json', v.array(v.pipe(v.string(), v.metadata({ examples: ['10.128.0.2'] })))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/warninglists/update', (c) => { throw new Error('Not implemented') })
