import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BlueprintWithCursorSchema))),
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
      'query',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    valid: Type.Boolean({
                      description:
                        'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
                    }),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          path: Type.Optional(
                            Type.String({
                              description:
                                'The path to the field with the error (e.g., `services[0].plan`)',
                            }),
                          ),
                          error: Type.String({ description: 'The error message' }),
                          line: Type.Optional(
                            Type.Integer({
                              description: 'The line number in the YAML file (1-indexed)',
                            }),
                          ),
                          column: Type.Optional(
                            Type.Integer({
                              description: 'The column number in the YAML file (1-indexed)',
                            }),
                          ),
                        }),
                        {
                          description:
                            'A list of validation errors. Only present if `valid` is `false`.',
                        },
                      ),
                    ),
                    plan: Type.Optional(
                      Type.Object(
                        {
                          services: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'The names of services that would be created as part of the Blueprint.',
                            }),
                          ),
                          databases: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'The names of Render Postgres databases that would be created as part of the Blueprint.',
                            }),
                          ),
                          keyValue: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'The names of Render Key Value instances that would be created as part of the Blueprint.',
                            }),
                          ),
                          envGroups: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'The names of environment groups that would be created as part of the Blueprint.',
                            }),
                          ),
                          workflows: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'The names of workflows that would be created as part of the Blueprint.',
                            }),
                          ),
                          totalActions: Type.Optional(
                            Type.Integer({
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
                ),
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
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.String({
            description:
              'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
            examples: ['tea-cjnxpkdhshc73d12t9i0'],
          }),
          file: Type.String({ description: 'The render.yaml file to validate, as a binary file.' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Paths1blueprints1BlueprintIdParameters0Schema,
                    ownerId: Type.String({
                      description: 'ID of the workspace that owns this Blueprint.',
                    }),
                    name: Type.String(),
                    status: Type.Union(
                      [
                        Type.Literal('created'),
                        Type.Literal('paused'),
                        Type.Literal('in_sync'),
                        Type.Literal('syncing'),
                        Type.Literal('error'),
                      ],
                      {
                        description:
                          'A Blueprint has status `created` until its first Sync is approved.',
                      },
                    ),
                    autoSync:
                      Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
                    repo: Type.String(),
                    branch: Type.String(),
                    path: Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
                    lastSync: Type.Optional(Type.String({ format: 'date-time' })),
                    resources: Type.Array(
                      Type.Object({
                        id: Type.String(),
                        name: Type.String(),
                        type: Type.Union(
                          [
                            Type.Literal('static_site'),
                            Type.Literal('web_service'),
                            Type.Literal('private_service'),
                            Type.Literal('background_worker'),
                            Type.Literal('cron_job'),
                            Type.Literal('redis'),
                            Type.Literal('key_value'),
                            Type.Literal('postgres'),
                            Type.Literal('environment_group'),
                            Type.Literal('build_source'),
                            Type.Literal('workflow'),
                          ],
                          { description: 'type of the resource (ex. web_service or postgres)' },
                        ),
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          blueprintId: Type.String({
            pattern: '^exs-[0-9a-z]{20}$',
            examples: ['exs-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          blueprintId: Type.String({
            pattern: '^exs-[0-9a-z]{20}$',
            examples: ['exs-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Paths1blueprints1BlueprintIdParameters0Schema,
                    ownerId: Type.String({
                      description: 'ID of the workspace that owns this Blueprint.',
                    }),
                    name: Type.String(),
                    status:
                      Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
                    autoSync:
                      Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
                    repo: Type.String(),
                    branch: Type.String(),
                    path: Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
                    lastSync: Type.Optional(Type.String({ format: 'date-time' })),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'The request contains invalid values (such as an empty branch or path),\nbranch updates are not available for the workspace, or the Blueprint file\ncould not be read and validated after changing the branch.\n',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': {
          description:
            'The Blueprint was not found, or the Blueprint file could not be found\nat the requested path when the branch is unchanged.\n',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          blueprintId: Type.String({
            pattern: '^exs-[0-9a-z]{20}$',
            examples: ['exs-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SyncWithCursorSchema))),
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
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
