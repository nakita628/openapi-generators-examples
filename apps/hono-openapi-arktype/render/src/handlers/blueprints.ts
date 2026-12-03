import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  BlueprintWithCursorSchema,
  SyncWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _410GoneResponse,
  _413RequestEntityTooLargeResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const blueprintsHandler = new Hono()
  .get(
    '/blueprints',
    describeRoute({
      summary: 'List Blueprints',
      description:
        'List Blueprints for the specified workspaces. If no workspaces are provided, returns all Blueprints the API key has access to.\n',
      operationId: 'list-blueprints',
      tags: ['Blueprints'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(BlueprintWithCursorSchema).array()) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      type({
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blueprints/validate',
    describeRoute({
      summary: 'Validate Blueprint',
      description:
        'Validate a `render.yaml` Blueprint file without creating or modifying any resources. This endpoint checks the syntax and structure of the Blueprint, validates that all required fields are present, and returns a plan indicating the resources that would be created.\n\nRequests to this endpoint use `Content-Type: multipart/form-data`. The request body (including the Blueprint file) cannot exceed 10MB in size.\n',
      operationId: 'validate-blueprint',
      tags: ['Blueprints'],
      responses: {
        '200': {
          description: 'Validation complete',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '413': _413RequestEntityTooLargeResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'form',
      type({
        ownerId: type('string').describe(
          'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
        ),
        file: type('File').describe('The render.yaml file to validate, as a binary file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blueprints/:blueprintId',
    describeRoute({
      summary: 'Retrieve Blueprint',
      description: 'Retrieve the Blueprint with the provided ID.\n',
      operationId: 'retrieve-blueprint',
      tags: ['Blueprints'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blueprints/:blueprintId',
    describeRoute({
      summary: 'Disconnect Blueprint',
      operationId: 'disconnect-blueprint',
      description:
        'Disconnect the Blueprint with the provided ID.\n\nDisconnecting a Blueprint stops automatic resource syncing via the associated `render.yaml` file. It does not _delete_ any services or other resources that were managed by the blueprint.\n',
      tags: ['Blueprints'],
      responses: {
        '204': { description: 'Blueprint disconnected' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/blueprints/:blueprintId',
    describeRoute({
      summary: 'Update Blueprint',
      description: 'Update the Blueprint with the provided ID.\n',
      operationId: 'update-blueprint',
      tags: ['Blueprints'],
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
        '400': {
          description:
            'The request contains invalid values (such as an empty branch or path),\nbranch updates are not available for the workspace, or the Blueprint file\ncould not be read and validated after changing the branch.\n',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': {
          description:
            'The Blueprint was not found, or the Blueprint file could not be found\nat the requested path when the branch is unchanged.\n',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ blueprintId: type('string').and(/^exs-[0-9a-z]{20}$/) })),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blueprints/:blueprintId/syncs',
    describeRoute({
      description:
        'List syncs for the Blueprint with the provided ID.\nSyncs that are planned but not yet approved (in the `created` state) are not included.\n',
      summary: 'List Blueprint syncs',
      operationId: 'list-blueprint-syncs',
      tags: ['Blueprints'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(SyncWithCursorSchema).array()) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
