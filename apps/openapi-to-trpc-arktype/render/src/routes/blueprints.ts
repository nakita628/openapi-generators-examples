import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BlueprintWithCursorSchema, SyncWithCursorSchema } from '../components'

const t = initTRPC.create()

export const blueprintsRouter = t.router({
  getBlueprints: t.procedure
    .input(
      type({
        'ownerId?': 'string[]',
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(type(BlueprintWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlueprintsValidate: t.procedure
    .output(
      type({
        valid: type('boolean').describe(
          'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
        ),
        'errors?': type(
          type({
            'path?': type('string').describe(
              'The path to the field with the error (e.g., `services[0].plan`)',
            ),
            error: type('string').describe('The error message'),
            'line?': type('number.integer').describe(
              'The line number in the YAML file (1-indexed)',
            ),
            'column?': type('number.integer').describe(
              'The column number in the YAML file (1-indexed)',
            ),
          }),
        )
          .array()
          .describe('A list of validation errors. Only present if `valid` is `false`.'),
        'plan?': type({
          'services?': type('string[]').describe(
            'The names of services that would be created as part of the Blueprint.',
          ),
          'databases?': type('string[]').describe(
            'The names of Render Postgres databases that would be created as part of the Blueprint.',
          ),
          'keyValue?': type('string[]').describe(
            'The names of Render Key Value instances that would be created as part of the Blueprint.',
          ),
          'envGroups?': type('string[]').describe(
            'The names of environment groups that would be created as part of the Blueprint.',
          ),
          'workflows?': type('string[]').describe(
            'The names of workflows that would be created as part of the Blueprint.',
          ),
          'totalActions?': type('number.integer').describe(
            'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
          ),
        }).describe(
          'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlueprintsBlueprintId: t.procedure
    .input(type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) }))
    .output(
      type({
        id: Paths1blueprints1BlueprintIdParameters0Schema,
        ownerId: type('string').describe('ID of the workspace that owns this Blueprint.'),
        name: 'string',
        status: type("'created' | 'paused' | 'in_sync' | 'syncing' | 'error'").describe(
          'A Blueprint has status `created` until its first Sync is approved.',
        ),
        autoSync:
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
        repo: 'string',
        branch: 'string',
        path: Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
        'lastSync?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        resources: type(
          type({
            id: 'string',
            name: 'string',
            type: type(
              "'static_site' | 'web_service' | 'private_service' | 'background_worker' | 'cron_job' | 'redis' | 'key_value' | 'postgres' | 'environment_group' | 'build_source' | 'workflow'",
            ).describe('type of the resource (ex. web_service or postgres)'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlueprintsBlueprintId: t.procedure
    .input(type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBlueprintsBlueprintId: t.procedure
    .input(
      type({
        blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/),
        'name?': 'string',
        'autoSync?': type('boolean').describe(
          'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
        ),
        'path?': type('string').describe('Path to the Blueprint file in the repository'),
        'branch?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
          ),
      }),
    )
    .output(
      type({
        id: Paths1blueprints1BlueprintIdParameters0Schema,
        ownerId: type('string').describe('ID of the workspace that owns this Blueprint.'),
        name: 'string',
        status:
          Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        autoSync:
          Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
        repo: 'string',
        branch: 'string',
        path: Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
        'lastSync?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlueprintsBlueprintIdSyncs: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(type(SyncWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
