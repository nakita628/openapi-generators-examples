import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TagIdSchema,
  ApplicationCreateSchema,
  ApplicationTokenRequestWithGrantSchema,
  ConnectionCreateRequestSchema,
  ConnectionPatchRequestSchema,
  JobCreateRequestSchema,
  JobStatusEnumSchema,
  JobTypeEnumSchema,
  SourceCreateRequestSchema,
  SourcePutRequestSchema,
  SourcePatchRequestSchema,
  TagCreateRequestSchema,
  TagPatchRequestSchema,
  InitiateOauthRequestSchema,
  WorkspaceOAuthCredentialsRequestSchema,
  OrganizationOAuthCredentialsRequestSchema,
  ConnectorTypeSchema,
  DestinationCreateRequestSchema,
  DestinationPatchRequestSchema,
  DestinationPutRequestSchema,
  WorkspaceCreateRequestSchema,
  WorkspaceUpdateRequestSchema,
  PermissionCreateRequestSchema,
  PermissionUpdateRequestSchema,
  GroupCreateRequestSchema,
  GroupUpdateRequestSchema,
  GroupMemberAddRequestSchema,
  GroupPermissionCreateRequestSchema,
  CreateDeclarativeSourceDefinitionRequestSchema,
  UpdateDeclarativeSourceDefinitionRequestSchema,
  CreateDefinitionRequestSchema,
  UpdateDefinitionRequestSchema,
  ActorTypeEnumSchema,
  RegionCreateRequestSchema,
  RegionPatchRequestSchema,
  DataplaneCreateRequestSchema,
  DataplanePatchRequestSchema,
  EmbeddedWidgetRequestSchema,
  EmbeddedScopedTokenRequestSchema,
} from '../components'

export const publicHandler = new Hono()
  .get('/public', (c) => { throw new Error('Not implemented') })
  .get('/public/v1/health', (c) => { throw new Error('Not implemented') })
  .get('/public/v1/applications', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/v1/applications',
    sValidator('json', Schema.toStandardSchemaV1(ApplicationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/applications/:applicationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/applications/:applicationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ applicationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/applications/token',
    sValidator('json', Schema.toStandardSchemaV1(ApplicationTokenRequestWithGrantSchema)),
    sValidator('form', Schema.toStandardSchemaV1(ApplicationTokenRequestWithGrantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/jobs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          jobType: Schema.optionalKey(JobTypeEnumSchema),
          workspaceIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          status: Schema.optionalKey(JobStatusEnumSchema),
          createdAtStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAtEnd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAtStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAtEnd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.String.check(Schema.isPattern(/\w+|(ASC|DESC)/))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/jobs',
    sValidator('json', Schema.toStandardSchemaV1(JobCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/jobs/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/jobs/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/regions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/regions',
    sValidator('json', Schema.toStandardSchemaV1(RegionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/regions/:regionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/regions/:regionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/regions/:regionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RegionPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/dataplanes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          regionIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/dataplanes',
    sValidator('json', Schema.toStandardSchemaV1(DataplaneCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/dataplanes/:dataplaneId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataplaneId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/dataplanes/:dataplaneId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataplaneId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/dataplanes/:dataplaneId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataplaneId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataplanePatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connector_definitions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: ConnectorTypeSchema,
          workspaceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDeclarativeSourceDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateDeclarativeSourceDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/declarative_sources/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/sources',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/sources/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces/:workspaceId/definitions/destinations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateDefinitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/definitions/destinations/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          definitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/sources',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          includeDeleted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/sources',
    sValidator('json', Schema.toStandardSchemaV1(SourceCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/sources/:sourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeSecretCoordinates: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/sources/:sourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SourcePutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/sources/:sourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/sources/:sourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SourcePatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/destinations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          includeDeleted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/destinations',
    sValidator('json', Schema.toStandardSchemaV1(DestinationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/destinations/:destinationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeSecretCoordinates: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/destinations/:destinationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DestinationPutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/destinations/:destinationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/destinations/:destinationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DestinationPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/oauth/callback',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queryParams: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/sources/initiateOAuth',
    sValidator('json', Schema.toStandardSchemaV1(InitiateOauthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          tagIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          includeDeleted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/connections',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/connections/:connectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/connections/:connectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/connections/:connectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ connectionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConnectionPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/streams',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceId: Schema.String.check(Schema.isUUID()),
          destinationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ignoreCache: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          includeDeleted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/workspaces',
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/public/v1/workspaces/:workspaceId/oauthCredentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspaceId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceOAuthCredentialsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/workspaces/:workspaceId/oauthCredentials/:actorType/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceId: Schema.String.check(Schema.isUUID()),
          actorType: ActorTypeEnumSchema,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ permissionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/permissions/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ permissionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/permissions/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ permissionId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermissionUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/permissions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/permissions',
    sValidator('json', Schema.toStandardSchemaV1(PermissionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/public/v1/organizations', (c) => { throw new Error('Not implemented') })
  .put(
    '/public/v1/organizations/:organizationId/oauthCredentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationOAuthCredentialsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/organizations/:organizationId/oauthCredentials/:actorType/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          actorType: ActorTypeEnumSchema,
          name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String.check(Schema.isUUID()),
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          emails: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups',
    sValidator('json', Schema.toStandardSchemaV1(GroupCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups/:groupId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupMemberAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId/members/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/groups/:groupId/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/groups/:groupId/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupPermissionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/groups/:groupId/permissions/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.String.check(Schema.isUUID()),
          permissionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspaceIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/tags',
    sValidator('json', Schema.toStandardSchemaV1(TagCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/v1/tags/:tagId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/public/v1/tags/:tagId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/v1/tags/:tagId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(TagPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/embedded/widget_token',
    sValidator('json', Schema.toStandardSchemaV1(EmbeddedWidgetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/v1/embedded/scoped_token',
    sValidator('json', Schema.toStandardSchemaV1(EmbeddedScopedTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/public/v1/embedded/organizations', (c) => { throw new Error('Not implemented') })
