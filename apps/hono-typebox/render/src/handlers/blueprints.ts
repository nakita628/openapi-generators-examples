import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const blueprintsHandler = new Hono()
  .get(
    '/blueprints',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blueprints/validate',
    tbValidator(
      'form',
      Type.Object({
        ownerId: Type.String({
          description:
            'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
          examples: ['tea-cjnxpkdhshc73d12t9i0'],
        }),
        file: Type.String({ description: 'The render.yaml file to validate, as a binary file.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blueprints/:blueprintId',
    tbValidator(
      'param',
      Type.Object({
        blueprintId: Type.String({
          pattern: '^exs-[0-9a-z]{20}$',
          examples: ['exs-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blueprints/:blueprintId',
    tbValidator(
      'param',
      Type.Object({
        blueprintId: Type.String({
          pattern: '^exs-[0-9a-z]{20}$',
          examples: ['exs-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/blueprints/:blueprintId',
    tbValidator(
      'param',
      Type.Object({
        blueprintId: Type.String({
          pattern: '^exs-[0-9a-z]{20}$',
          examples: ['exs-cph1rs3idesc73a2b2mg'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        autoSync: Type.Optional(
          Type.Boolean({
            description:
              'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
          }),
        ),
        path: Type.Optional(
          Type.String({
            description: 'Path to the Blueprint file in the repository',
            examples: ['render.yaml'],
          }),
        ),
        branch: Type.Optional(
          Type.String({
            minLength: 1,
            description:
              'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blueprints/:blueprintId/syncs',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
