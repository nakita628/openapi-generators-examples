import { t, type UnwrapSchema } from 'elysia'
import { BlueprintWithCursorSchema, SyncWithCursorSchema } from '../../components/schemas'

export const BlueprintsModel = {
  listBlueprintsQuery: t.Object({
    ownerId: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listBlueprintsResponse200: t.Array(BlueprintWithCursorSchema),
  validateBlueprintBody: t.Form({
    ownerId: t.String({
      example: 'tea-cjnxpkdhshc73d12t9i0',
      description:
        'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
    }),
    file: t.File({ description: 'The render.yaml file to validate, as a binary file.' }),
  }),
  validateBlueprintResponse200: t.Object({
    valid: t.Boolean({
      description:
        'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
    }),
    errors: t.Optional(
      t.Array(
        t.Object({
          path: t.Optional(
            t.String({
              description: 'The path to the field with the error (e.g., `services[0].plan`)',
            }),
          ),
          error: t.String({ description: 'The error message' }),
          line: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The line number in the YAML file (1-indexed)',
            }),
          ),
          column: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The column number in the YAML file (1-indexed)',
            }),
          ),
        }),
        { description: 'A list of validation errors. Only present if `valid` is `false`.' },
      ),
    ),
    plan: t.Optional(
      t.Object(
        {
          services: t.Optional(
            t.Array(t.String(), {
              description: 'The names of services that would be created as part of the Blueprint.',
            }),
          ),
          databases: t.Optional(
            t.Array(t.String(), {
              description:
                'The names of Render Postgres databases that would be created as part of the Blueprint.',
            }),
          ),
          keyValue: t.Optional(
            t.Array(t.String(), {
              description:
                'The names of Render Key Value instances that would be created as part of the Blueprint.',
            }),
          ),
          envGroups: t.Optional(
            t.Array(t.String(), {
              description:
                'The names of environment groups that would be created as part of the Blueprint.',
            }),
          ),
          workflows: t.Optional(
            t.Array(t.String(), {
              description: 'The names of workflows that would be created as part of the Blueprint.',
            }),
          ),
          totalActions: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
            }),
          ),
        },
        {
          description:
            'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
        },
      ),
    ),
  }),
  retrieveBlueprintParams: t.Object({
    blueprintId: t.String({ pattern: '^exs-[0-9a-z]{20}$', example: 'exs-cph1rs3idesc73a2b2mg' }),
  }),
  retrieveBlueprintResponse200: t.Object({
    id: t.Unknown(),
    ownerId: t.String({ description: 'ID of the workspace that owns this Blueprint.' }),
    name: t.String(),
    status: t.UnionEnum(['created', 'paused', 'in_sync', 'syncing', 'error'], {
      description: 'A Blueprint has status `created` until its first Sync is approved.',
      default: undefined,
    }),
    autoSync: t.Unknown(),
    repo: t.String(),
    branch: t.String(),
    path: t.Unknown(),
    lastSync: t.Optional(t.Date()),
    resources: t.Array(
      t.Object({
        id: t.String(),
        name: t.String(),
        type: t.UnionEnum(
          [
            'static_site',
            'web_service',
            'private_service',
            'background_worker',
            'cron_job',
            'redis',
            'key_value',
            'postgres',
            'environment_group',
            'build_source',
            'workflow',
          ],
          { description: 'type of the resource (ex. web_service or postgres)', default: undefined },
        ),
      }),
    ),
  }),
  disconnectBlueprintParams: t.Object({
    blueprintId: t.String({ pattern: '^exs-[0-9a-z]{20}$', example: 'exs-cph1rs3idesc73a2b2mg' }),
  }),
  updateBlueprintParams: t.Object({
    blueprintId: t.String({ pattern: '^exs-[0-9a-z]{20}$', example: 'exs-cph1rs3idesc73a2b2mg' }),
  }),
  updateBlueprintBody: t.Object({
    name: t.Optional(t.String()),
    autoSync: t.Optional(
      t.Boolean({
        description:
          'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
      }),
    ),
    path: t.Optional(
      t.String({
        example: 'render.yaml',
        description: 'Path to the Blueprint file in the repository',
      }),
    ),
    branch: t.Optional(
      t.String({
        minLength: 1,
        description:
          'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
      }),
    ),
  }),
  updateBlueprintResponse200: t.Object({
    id: t.Unknown(),
    ownerId: t.String({ description: 'ID of the workspace that owns this Blueprint.' }),
    name: t.String(),
    status: t.Unknown(),
    autoSync: t.Unknown(),
    repo: t.String(),
    branch: t.String(),
    path: t.Unknown(),
    lastSync: t.Optional(t.Date()),
  }),
  listBlueprintSyncsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listBlueprintSyncsResponse200: t.Array(SyncWithCursorSchema),
} as const

export type BlueprintsModel = {
  [k in keyof typeof BlueprintsModel]: UnwrapSchema<(typeof BlueprintsModel)[k]>
}
