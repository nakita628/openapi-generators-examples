import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const environmentsHandler = new Hono()
  .get('/environments', (c) => { throw new Error('Not implemented') })
  .post(
    '/environments',
    sValidator(
      'json',
      z.object({
        environment: z
          .object({
            name: z
              .string()
              .meta({ examples: ['Sample Environment Name (required)'] })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['variable_name_1'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['The value of the variable'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environment_uid',
    sValidator('param', z.object({ environment_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/environments/:environment_uid',
    sValidator('param', z.object({ environment_uid: z.string() })),
    sValidator(
      'json',
      z.object({
        environment: z
          .object({
            name: z
              .string()
              .meta({ examples: ['New Name'] })
              .exactOptional(),
            values: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['name'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['Bruce Wayne'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environment_uid',
    sValidator('param', z.object({ environment_uid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
