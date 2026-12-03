import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const blueprintsHandler = new Hono()
  .get(
    '/blueprints',
    sValidator(
      'query',
      v.object({
        ownerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blueprints/validate',
    sValidator(
      'form',
      v.object({
        ownerId: v.pipe(
          v.string(),
          v.description(
            'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
          ),
          v.metadata({ examples: ['tea-cjnxpkdhshc73d12t9i0'] }),
        ),
        file: v.pipe(
          v.file(),
          v.description('The render.yaml file to validate, as a binary file.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blueprints/:blueprintId',
    sValidator(
      'param',
      v.object({
        blueprintId: v.pipe(
          v.pipe(v.string(), v.regex(/^exs-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blueprints/:blueprintId',
    sValidator(
      'param',
      v.object({
        blueprintId: v.pipe(
          v.pipe(v.string(), v.regex(/^exs-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/blueprints/:blueprintId',
    sValidator(
      'param',
      v.object({
        blueprintId: v.pipe(
          v.pipe(v.string(), v.regex(/^exs-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.string(),
          autoSync: v.pipe(
            v.boolean(),
            v.description(
              'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
            ),
          ),
          path: v.pipe(
            v.string(),
            v.description('Path to the Blueprint file in the repository'),
            v.metadata({ examples: ['render.yaml'] }),
          ),
          branch: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blueprints/:blueprintId/syncs',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
