import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WarninglistIdSchema } from '../components'

export const warninglistsHandler = new Hono()
  .get('/warninglists', (c) => { throw new Error('Not implemented') })
  .post(
    '/warninglists',
    sValidator(
      'form',
      z.object({
        value: z
          .string()
          .nullable()
          .meta({
            description: 'Search term to be used to match warninglists name, description or type.',
          })
          .exactOptional(),
        enabled: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/toggleEnable',
    sValidator(
      'form',
      z.object({
        id: z
          .union([
            WarninglistIdSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(WarninglistIdSchema),
            ),
          ])
          .exactOptional(),
        name: z
          .union([
            z.string().meta({ examples: ['%search term%'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ examples: ['%search term%'] })),
            ),
          ])
          .exactOptional(),
        enabled: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/warninglists/view/:warninglistId',
    sValidator('param', z.object({ warninglistId: WarninglistIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/checkValue',
    sValidator('json', z.array(z.string().meta({ examples: ['10.128.0.2'] }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/warninglists/update', (c) => { throw new Error('Not implemented') })
