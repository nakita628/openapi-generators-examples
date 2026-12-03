import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CustomtemplatesCustomTemplateFromFileContentPayloadSchema,
  CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema,
  CustomtemplatesCustomTemplateUpdatePayloadSchema,
} from '../components'

export const customTemplatesHandler = new Hono()
  .get(
    '/custom_templates',
    sValidator(
      'query',
      z.object({
        type: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3)]),
            ),
          ),
        ),
        edge: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_templates/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_templates/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', CustomtemplatesCustomTemplateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom_templates/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_templates/:id/file',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom_templates/:id/git_fetch',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_templates/create/file',
    sValidator(
      'form',
      z.object({
        Title: z.string().meta({ description: 'Title of the template' }),
        Description: z.string().meta({ description: 'Description of the template' }),
        Note: z
          .string()
          .meta({ description: 'A note that will be displayed in the UI. Supports HTML content' }),
        Platform: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2)]),
          )
          .meta({
            description: "Platform associated to the template (1 - 'linux', 2 - 'windows')",
          }),
        Type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(2), z.literal(3)]),
          )
          .meta({ description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)' }),
        File: z.file().meta({ description: 'File' }),
        Logo: z.string().meta({ description: "URL of the template's logo" }).exactOptional(),
        Variables: z
          .string()
          .meta({ description: 'A json array of variables definitions' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_templates/create/repository',
    sValidator('json', CustomtemplatesCustomTemplateFromGitRepositoryPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/custom_templates/create/string',
    sValidator('json', CustomtemplatesCustomTemplateFromFileContentPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
