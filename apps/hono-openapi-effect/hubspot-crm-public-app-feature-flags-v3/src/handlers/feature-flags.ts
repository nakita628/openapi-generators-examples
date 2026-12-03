import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(FlagsForAppResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(FlagResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(FlagResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FlagPutRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(FlagResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(PortalFlagStateBatchResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          startPortalId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(PortalFlagStateBatchResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PortalFlagStateBatchDeleteRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(PortalFlagStateBatchResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PortalFlagStateBatchPutRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(PortalFlagStateResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          portalId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(PortalFlagStateResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          portalId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PortalFlagStatePutRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(PortalFlagStateResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
          flagName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          portalId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
