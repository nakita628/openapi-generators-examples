import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(BlueprintWithCursorSchema)) } },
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
                v.object({
                  valid: v.pipe(
                    v.boolean(),
                    v.description(
                      'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
                    ),
                  ),
                  errors: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          path: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'The path to the field with the error (e.g., `services[0].plan`)',
                              ),
                            ),
                          ),
                          error: v.pipe(v.string(), v.description('The error message')),
                          line: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The line number in the YAML file (1-indexed)'),
                            ),
                          ),
                          column: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The column number in the YAML file (1-indexed)'),
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'A list of validation errors. Only present if `valid` is `false`.',
                      ),
                    ),
                  ),
                  plan: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          services: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'The names of services that would be created as part of the Blueprint.',
                            ),
                          ),
                          databases: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'The names of Render Postgres databases that would be created as part of the Blueprint.',
                            ),
                          ),
                          keyValue: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'The names of Render Key Value instances that would be created as part of the Blueprint.',
                            ),
                          ),
                          envGroups: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'The names of environment groups that would be created as part of the Blueprint.',
                            ),
                          ),
                          workflows: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'The names of workflows that would be created as part of the Blueprint.',
                            ),
                          ),
                          totalActions: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
                      ),
                    ),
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
                v.object({
                  id: Paths1blueprints1BlueprintIdParameters0Schema,
                  ownerId: v.pipe(
                    v.string(),
                    v.description('ID of the workspace that owns this Blueprint.'),
                  ),
                  name: v.string(),
                  status: v.pipe(
                    v.picklist(['created', 'paused', 'in_sync', 'syncing', 'error']),
                    v.description(
                      'A Blueprint has status `created` until its first Sync is approved.',
                    ),
                  ),
                  autoSync: v.lazy(
                    () =>
                      Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
                  ),
                  repo: v.string(),
                  branch: v.string(),
                  path: v.lazy(
                    () =>
                      Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
                  ),
                  lastSync: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  resources: v.array(
                    v.object({
                      id: v.string(),
                      name: v.string(),
                      type: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('type of the resource (ex. web_service or postgres)'),
                      ),
                    }),
                  ),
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
    validator(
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
    validator(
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
                v.object({
                  id: Paths1blueprints1BlueprintIdParameters0Schema,
                  ownerId: v.pipe(
                    v.string(),
                    v.description('ID of the workspace that owns this Blueprint.'),
                  ),
                  name: v.string(),
                  status: v.lazy(
                    () =>
                      Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
                  ),
                  autoSync: v.lazy(
                    () =>
                      Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
                  ),
                  repo: v.string(),
                  branch: v.string(),
                  path: v.lazy(
                    () =>
                      Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
                  ),
                  lastSync: v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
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
    validator(
      'param',
      v.object({
        blueprintId: v.pipe(
          v.pipe(v.string(), v.regex(/^exs-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      description:
        'List syncs for the Blueprint with the provided ID.\nSyncs that are planned but not yet approved (in the `created` state) are not included.\n',
      summary: 'List Blueprint syncs',
      operationId: 'list-blueprint-syncs',
      tags: ['Blueprints'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(SyncWithCursorSchema)) } },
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
