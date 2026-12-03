import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const blueprintsHandler = new Hono()
  .get(
    '/blueprints',
    sValidator(
      'query',
      z.object({
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blueprints/validate',
    sValidator(
      'form',
      z.object({
        ownerId: z
          .string()
          .meta({
            description:
              'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
            examples: ['tea-cjnxpkdhshc73d12t9i0'],
          }),
        file: z.file().meta({ description: 'The render.yaml file to validate, as a binary file.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blueprints/:blueprintId',
    sValidator(
      'param',
      z.object({
        blueprintId: z
          .string()
          .regex(/^exs-[0-9a-z]{20}$/)
          .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blueprints/:blueprintId',
    sValidator(
      'param',
      z.object({
        blueprintId: z
          .string()
          .regex(/^exs-[0-9a-z]{20}$/)
          .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/blueprints/:blueprintId',
    sValidator(
      'param',
      z.object({
        blueprintId: z
          .string()
          .regex(/^exs-[0-9a-z]{20}$/)
          .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        autoSync: z
          .boolean()
          .meta({
            description:
              'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description: 'Path to the Blueprint file in the repository',
            examples: ['render.yaml'],
          })
          .exactOptional(),
        branch: z
          .string()
          .min(1)
          .meta({
            description:
              'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blueprints/:blueprintId/syncs',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
