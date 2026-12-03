import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntercomVersionSchema } from '../components'

export const foldersHandler = new Hono()
  .get(
    '/folders',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        parent_folder_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        folder: z.object({
          name: z
            .string()
            .meta({ description: 'The name of the folder', examples: ['Product Documentation'] }),
          description: z
            .string()
            .meta({
              description: 'The description of the folder',
              examples: ['Internal product documentation'],
            })
            .exactOptional(),
          emoji: z
            .string()
            .meta({ description: 'An emoji for the folder', examples: ['📚'] })
            .exactOptional(),
          parent_folder_id: z
            .int()
            .nullable()
            .meta({ description: 'The ID of the parent folder', examples: [null] })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        folder: z.object({
          name: z
            .string()
            .meta({
              description: 'The name of the folder',
              examples: ['Updated Product Documentation'],
            })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description: 'The description of the folder',
              examples: ['Updated internal product documentation'],
            })
            .exactOptional(),
          emoji: z
            .string()
            .meta({ description: 'An emoji for the folder', examples: ['📖'] })
            .exactOptional(),
          parent_folder_id: z
            .int()
            .nullable()
            .meta({
              description:
                'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
              examples: [null],
            })
            .exactOptional(),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
