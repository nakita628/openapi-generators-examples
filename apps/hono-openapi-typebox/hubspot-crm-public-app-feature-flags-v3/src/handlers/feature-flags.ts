import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FlagPutRequestSchema,
  FlagResponseSchema,
  FlagsForAppResponseSchema,
  PortalFlagStateBatchDeleteRequestSchema,
  PortalFlagStateBatchPutRequestSchema,
  PortalFlagStateBatchResponseSchema,
  PortalFlagStatePutRequestSchema,
  PortalFlagStateResponseSchema,
  ErrorResponse,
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

export const featureFlagsHandler = new Hono()
  .get(
    '/feature-flags/2026-09/:appId/flags/all',
    describeRoute({
      tags: ['Basic'],
      summary: 'List Flags',
      description:
        "Retrieve all feature flags associated with a specific application in your HubSpot account. This endpoint is useful for developers who need to manage or audit feature flags for their applications. It requires the application ID to identify which application's flags to list.",
      operationId:
        'get-/feature-flags/2026-09/{appId}/flags/all_/feature-flags/v3/{appId}/flags/all',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FlagsForAppResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feature-flags/2026-09/:appId/flags/:flagName',
    describeRoute({
      tags: ['Basic'],
      summary: "Retrieve an app's feature flags",
      description:
        "Retrieve the current status of the app's feature flags. No request body is included.",
      operationId: 'get-/feature-flags/2026-09/{appId}/flags/{flagName}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FlagResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          flagName: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/feature-flags/2026-09/:appId/flags/:flagName',
    describeRoute({
      tags: ['Basic'],
      summary: "Set an app's feature flag",
      description:
        "Set a feature flag for an app. For example, update the `hs-hide-crm-cards` flag's `defaultState` to `ON` to hide classic CRM cards from new installs.",
      operationId: 'put-/feature-flags/2026-09/{appId}/flags/{flagName}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FlagResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          flagName: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FlagPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/feature-flags/2026-09/:appId/flags/:flagName',
    describeRoute({
      tags: ['Basic'],
      summary: "Delete an app's feature flag",
      description:
        'Delete a feature flag in an app.  For example, delete the `hs-release-app-cards` flag after all accounts have been migrated.',
      operationId: 'delete-/feature-flags/2026-09/{appId}/flags/{flagName}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FlagResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          flagName: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve accounts with a set flag state',
      description:
        'Retrieve a list of HubSpot accounts with an account-level flag setting for the specified app. No request body is included.',
      operationId: 'get-/feature-flags/2026-09/{appId}/flags/{flagName}/portals',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortalFlagStateBatchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          flagName: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startPortalId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/batch/delete',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch delete account flag state',
      description:
        'Delete an account-level flag state for multiple HubSpot accounts at once. Use this endpoint to manage flag exposure for groups of HubSpot accounts.',
      operationId: 'post-/feature-flags/2026-09/{appId}/flags/{flagName}/portals/batch/delete',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortalFlagStateBatchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          flagName: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PortalFlagStateBatchDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/batch/upsert',
    describeRoute({
      tags: ['Batch'],
      summary: 'Batch set account flag state',
      description:
        'Set the portal flag state for multiple HubSpot accounts at once. Use this endpoint to manage flag exposure for groups of HubSpot accounts.',
      operationId: 'post-/feature-flags/2026-09/{appId}/flags/{flagName}/portals/batch/upsert',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortalFlagStateBatchResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          flagName: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PortalFlagStateBatchPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/:portalId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve account flag state',
      description: 'Retrieve the account-level flag state of a specific HubSpot account.',
      operationId: 'get-/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortalFlagStateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          flagName: Type.String({ examples: [null] }),
          portalId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/:portalId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Set an account flag state',
      description: 'Specify an account-level flag state for a specific HubSpot account.',
      operationId: 'put-/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortalFlagStateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          flagName: Type.String({ examples: [null] }),
          portalId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PortalFlagStatePutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/feature-flags/2026-09/:appId/flags/:flagName/portals/:portalId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete an account flag state',
      description:
        'Delete an account-level flag state for a specific HubSpot account. No request body is included.',
      operationId: 'delete-/feature-flags/2026-09/{appId}/flags/{flagName}/portals/{portalId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PortalFlagStateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          flagName: Type.String({ examples: [null] }),
          portalId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
