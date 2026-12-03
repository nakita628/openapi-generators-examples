import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  OrganizationSchema,
  SandboxClassSchema,
  SandboxStateSchema,
  SandboxListSortFieldSchema,
  SandboxListSortDirectionSchema,
  ListSandboxesResponseSchema,
  SandboxSchema,
  PaginatedSandboxesDeprecatedSchema,
  CreateSandboxSchema,
  ResizeSandboxSchema,
  SandboxLabelsSchema,
  UpdateSandboxStateDtoSchema,
  CreateSandboxSnapshotSchema,
  ForkSandboxSchema,
  UpdateSandboxNetworkSettingsSchema,
  PortPreviewUrlSchema,
  SignedPortPreviewUrlSchema,
  UrlSchema,
  SshAccessDtoSchema,
  SshAccessValidationDtoSchema,
  ToolboxProxyUrlSchema,
  RegionQuotaSchema,
  PaginatedLogsSchema,
  PaginatedTracesSchema,
  TraceSpanSchema,
  MetricsResponseSchema,
} from '../components'

export const sandboxHandler = new Hono()
  .get(
    '/sandbox',
    describeRoute({
      description: 'Advanced filtering and ordering. Eventually consistent.',
      operationId: 'listSandboxes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSandboxesResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List sandboxes',
      tags: ['sandbox'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['{"label1": "value1", "label2": "value2"}'],
            }),
          ),
          includeErroredDeleted: Schema.String.check(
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
          states: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SandboxStateSchema)),
            ),
          ),
          snapshots: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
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
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sandboxClasses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SandboxClassSchema)),
            ),
          ),
          minCpu: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          maxCpu: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          minMemoryGiB: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          maxMemoryGiB: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          minDiskGiB: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          maxDiskGiB: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          isPublic: Schema.optionalKey(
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
          isRecoverable: Schema.optionalKey(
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
          createdAtAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00Z'] }),
          ),
          createdAtBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-12-31T23:59:59Z'] }),
          ),
          lastEventAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00Z'] }),
          ),
          lastEventBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-12-31T23:59:59Z'] }),
          ),
          sort: Schema.optionalKey(SandboxListSortFieldSchema),
          order: Schema.optionalKey(SandboxListSortDirectionSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox',
    describeRoute({
      operationId: 'createSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'The sandbox has been successfully created.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create a new sandbox',
      tags: ['sandbox'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateSandboxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/paginated',
    describeRoute({
      deprecated: true,
      operationId: 'listSandboxesPaginated_deprecated',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedSandboxesDeprecatedSchema)),
            },
          },
          description: 'Paginated list of all sandboxes',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: '[DEPRECATED] List all sandboxes paginated',
      tags: ['sandbox'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
          labels: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['{"label1": "value1", "label2": "value2"}'],
            }),
          ),
          includeErroredDeleted: Schema.String.check(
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
          states: Schema.optionalKey(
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
                  Schema.Literals([
                    'creating',
                    'restoring',
                    'destroying',
                    'started',
                    'stopped',
                    'starting',
                    'stopping',
                    'error',
                    'build_failed',
                    'pending_build',
                    'building_snapshot',
                    'unknown',
                    'pulling_snapshot',
                    'archived',
                    'archiving',
                    'resizing',
                    'snapshotting',
                    'forking',
                    'pausing',
                    'paused',
                    'resuming',
                  ]),
                ),
              ),
            ),
          ),
          snapshots: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          regions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          minCpu: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          maxCpu: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          minMemoryGiB: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          maxMemoryGiB: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          minDiskGiB: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          maxDiskGiB: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          lastEventAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00Z'] }),
          ),
          lastEventBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2024-12-31T23:59:59Z'] }),
          ),
          sort: Schema.Literals([
            'id',
            'name',
            'state',
            'snapshot',
            'region',
            'updatedAt',
            'createdAt',
            'lastActivityAt',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('createdAt'))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/for-runner',
    describeRoute({
      operationId: 'getSandboxesForRunner',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SandboxSchema))),
            },
          },
          description: 'List of sandboxes for the authenticated runner',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandboxes for the authenticated runner',
      tags: ['sandbox'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          states: Schema.optionalKey(Schema.String),
          skipReconcilingSandboxes: Schema.optionalKey(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName',
    describeRoute({
      operationId: 'getSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Sandbox details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox details',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbose: Schema.optionalKey(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxIdOrName',
    describeRoute({
      operationId: 'deleteSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Sandbox has been deleted',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete sandbox',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/recover',
    describeRoute({
      operationId: 'recoverSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Recovery initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Recover sandbox from error state',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skipStart: Schema.optionalKey(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/start',
    describeRoute({
      description:
        'Starts a stopped or archived sandbox, or resumes a paused sandbox. The transition taken depends on the current sandbox state.',
      operationId: 'startSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description:
            'Sandbox has been started, is being restored from archived state, or is being resumed from paused',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Start or resume sandbox',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/stop',
    describeRoute({
      operationId: 'stopSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Sandbox has been stopped',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Stop sandbox',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.optionalKey(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/pause',
    describeRoute({
      operationId: 'pauseSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Sandbox pause has been initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Pause sandbox',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/resize',
    describeRoute({
      operationId: 'resizeSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Sandbox has been resized',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Resize sandbox resources',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ResizeSandboxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandbox/:sandboxIdOrName/labels',
    describeRoute({
      operationId: 'replaceLabels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SandboxLabelsSchema)),
            },
          },
          description: 'Labels have been successfully replaced',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Replace sandbox labels',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SandboxLabelsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandbox/:sandboxId/state',
    describeRoute({
      operationId: 'updateSandboxState',
      responses: { '200': { description: 'Sandbox state has been successfully updated' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update sandbox state',
      tags: ['sandbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateSandboxStateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/backup',
    describeRoute({
      operationId: 'createBackup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Sandbox backup has been initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create sandbox backup',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/snapshot',
    describeRoute({
      operationId: 'createSandboxSnapshot',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Snapshot creation has been initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create a snapshot from a sandbox',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateSandboxSnapshotSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/fork',
    describeRoute({
      operationId: 'forkSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Fork operation has been initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Fork a sandbox',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ForkSandboxSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/forks',
    describeRoute({
      operationId: 'getSandboxForks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SandboxSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox fork children',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeDestroyed: Schema.optionalKey(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/parent',
    describeRoute({
      operationId: 'getSandboxParent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox fork parent',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/ancestors',
    describeRoute({
      operationId: 'getSandboxAncestors',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SandboxSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox fork ancestor chain',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/public/:isPublic',
    describeRoute({
      operationId: 'updatePublicStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Public status has been successfully updated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update public status',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          isPublic: Schema.String.check(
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxId/last-activity',
    describeRoute({
      operationId: 'updateLastActivity',
      responses: { '201': { description: 'Last activity has been updated' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update sandbox last activity',
      tags: ['sandbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/autostop/:interval',
    describeRoute({
      operationId: 'setAutostopInterval',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Auto-stop interval has been set',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set sandbox auto-stop interval',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          interval: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/autoarchive/:interval',
    describeRoute({
      operationId: 'setAutoArchiveInterval',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Auto-archive interval has been set',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set sandbox auto-archive interval',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          interval: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/autodelete/:interval',
    describeRoute({
      operationId: 'setAutoDeleteInterval',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Auto-delete interval has been set',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set sandbox auto-delete interval',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          interval: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/network-settings',
    describeRoute({
      description:
        'Changes outbound network policy on the runner for a running sandbox (for example block all traffic, restore access, or set a CIDR allow list).',
      operationId: 'updateNetworkSettings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Network settings have been updated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update sandbox network settings',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateSandboxNetworkSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/archive',
    describeRoute({
      operationId: 'archiveSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Sandbox has been archived',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Archive sandbox',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/ports/:port/preview-url',
    describeRoute({
      operationId: 'getPortPreviewUrl',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PortPreviewUrlSchema)),
            },
          },
          description: 'Preview URL for the specified port',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get preview URL for a sandbox port',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          port: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/ports/:port/signed-preview-url',
    describeRoute({
      operationId: 'getSignedPortPreviewUrl',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SignedPortPreviewUrlSchema)),
            },
          },
          description: 'Signed preview URL for the specified port',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get signed preview URL for a sandbox port',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiresInSeconds: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/ports/:port/signed-preview-url/:token/expire',
    describeRoute({
      operationId: 'expireSignedPortPreviewUrl',
      responses: { '200': { description: 'Signed preview URL has been expired' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Expire signed preview URL for a sandbox port',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxIdOrName: Schema.String,
          port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          token: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/build-logs',
    describeRoute({
      deprecated: true,
      description: 'This endpoint is deprecated. Use `getBuildLogsUrl` instead.',
      operationId: 'getBuildLogs',
      responses: { '200': { description: 'Build logs stream' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get build logs',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          follow: Schema.optionalKey(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxIdOrName/build-logs-url',
    describeRoute({
      operationId: 'getBuildLogsUrl',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UrlSchema)) },
          },
          description: 'Build logs URL',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get build logs URL',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/:sandboxIdOrName/ssh-access',
    describeRoute({
      operationId: 'createSshAccess',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SshAccessDtoSchema)) },
          },
          description: 'SSH access has been created',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create SSH access for sandbox',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiresInMinutes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sandbox/:sandboxIdOrName/ssh-access',
    describeRoute({
      operationId: 'revokeSshAccess',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'SSH access has been revoked',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Revoke SSH access for sandbox',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/ssh-access/validate',
    describeRoute({
      operationId: 'validateSshAccess',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SshAccessValidationDtoSchema)),
            },
          },
          description: 'SSH access validation result',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Validate SSH access for sandbox',
      tags: ['sandbox'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/toolbox-proxy-url',
    describeRoute({
      operationId: 'getToolboxProxyUrl',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ToolboxProxyUrlSchema)),
            },
          },
          description: 'Toolbox proxy URL for the specified sandbox',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get toolbox proxy URL for a sandbox',
      tags: ['sandbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/organization',
    describeRoute({
      operationId: 'getOrganizationBySandboxId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'Organization',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get organization by sandbox ID',
      tags: ['sandbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/region-quota',
    describeRoute({
      operationId: 'getRegionQuotaBySandboxId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionQuotaSchema)) },
          },
          description: 'Region quota',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get region quota by sandbox ID',
      tags: ['sandbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/logs',
    describeRoute({
      description: 'Retrieve OTEL logs for a sandbox within a time range',
      operationId: 'getSandboxLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedLogsSchema)),
            },
          },
          description: 'Paginated list of log entries',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox logs',
      tags: ['sandbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          severities: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/traces',
    describeRoute({
      description: 'Retrieve OTEL traces for a sandbox within a time range',
      operationId: 'getSandboxTraces',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedTracesSchema)),
            },
          },
          description: 'Paginated list of trace summaries',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox traces',
      tags: ['sandbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/traces/:traceId',
    describeRoute({
      description: 'Retrieve all spans for a specific trace',
      operationId: 'getSandboxTraceSpans',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TraceSpanSchema))),
            },
          },
          description: 'List of spans in the trace',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get trace spans',
      tags: ['sandbox'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, traceId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandbox/:sandboxId/telemetry/metrics',
    describeRoute({
      description: 'Retrieve OTEL metrics for a sandbox within a time range',
      operationId: 'getSandboxMetrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MetricsResponseSchema)),
            },
          },
          description: 'Metrics time series data',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox metrics',
      tags: ['sandbox'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          metricNames: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
