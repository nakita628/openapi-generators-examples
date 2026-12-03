import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  EmptyResponseSchema,
  NextPageSchema,
  CommandCodingAgentCompactSchema,
  CommandCodingAgentSessionResponseSchema,
  CommandCodingAgentSessionCreateRequestSchema,
  CommandLabelCompactSchema,
  CommandLabelCreateRequestSchema,
  CommandReleaseCompactSchema,
  CommandReleaseResponseSchema,
  CommandReleaseCreateRequestSchema,
  CommandReleaseUpdateRequestSchema,
  CommandReleaseTicketsRequestSchema,
  CommandReleaseTeamspacesRequestSchema,
  CommandTeamspaceCompactSchema,
  CommandTeamspaceResponseSchema,
  CommandTeamspaceCreateRequestSchema,
  CommandTeamspaceUpdateRequestSchema,
  CommandTicketCompactSchema,
  CommandTicketResponseSchema,
  CommandTicketCreateRequestSchema,
  CommandTicketLabelsRequestSchema,
  CommandTicketUpdateRequestSchema,
  CommandTodoCreateRequestSchema,
  CommandTodoUpdateRequestSchema,
  CommandTodoResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const commandHandler = new Hono()
  .post(
    '/command/coding_agent_sessions',
    describeRoute({
      summary: 'Start a coding agent session',
      description:
        "<b>Required scope: </b><code>command_coding_agent_sessions:write</code>\n\nStarts a coding agent session on a ticket or to-do, as delegating to a coding agent in Asana does. Requires permission to comment on the target and to use the coding agent. The target must be in a Command teamspace, and the user must have connected their account and set up the coding agent's settings in that teamspace; otherwise the request fails with `403` and the error `coding_agent_not_ready`. A ticket and its to-dos can have at most 10 sessions in status `launching` or `active` at once; starting another fails with `403` and the error `too_many_running_coding_agent_sessions`. The session is returned with status `launching`; problems found while launching show up later as status `failed` with a `fail_reason`.",
      tags: ['Command Coding Agent Sessions'],
      operationId: 'createCommandCodingAgentSession',
      responses: {
        '201': {
          description: 'Successfully started the coding agent session.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(CommandCodingAgentSessionResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_coding_agent_sessions:write'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'coding_agent',
                    'coding_agent.name',
                    'created_at',
                    'created_by',
                    'created_by.name',
                    'external_url',
                    'fail_reason',
                    'status',
                    'target',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandCodingAgentSessionCreateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/coding_agent_sessions/:session_gid',
    describeRoute({
      summary: 'Get a coding agent session',
      description:
        "<b>Required scope: </b><code>command_coding_agent_sessions:read</code>\n\nReturns the full record for a single coding agent session. Its status moves from `launching` to `active`, then to `completed` or `failed`. The gid of anything that isn't a coding agent session on a ticket or to-do returns 404.",
      tags: ['Command Coding Agent Sessions'],
      operationId: 'getCommandCodingAgentSession',
      responses: {
        '200': {
          description: 'Successfully retrieved the coding agent session.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(CommandCodingAgentSessionResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_coding_agent_sessions:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ session_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'coding_agent',
                    'coding_agent.name',
                    'created_at',
                    'created_by',
                    'created_by.name',
                    'external_url',
                    'fail_reason',
                    'status',
                    'target',
                    'workspace',
                    'workspace.name',
                  ]),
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
    '/command/coding_agents',
    describeRoute({
      summary: 'Get coding agents in a workspace',
      description:
        '<b>Required scope: </b><code>command_coding_agents:read</code>\n\nReturns compact records for the coding agents turned on in a workspace.',
      tags: ['Command Coding Agent Sessions'],
      operationId: 'getCommandCodingAgents',
      responses: {
        '200': {
          description: 'Successfully retrieved the coding agents.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CommandCodingAgentCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_coding_agents:read'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          opt_pretty: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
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
                  Schema.Literals(['name', 'offset', 'path', 'uri', 'workspace', 'workspace.name']),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/labels',
    describeRoute({
      summary: 'Create a label',
      description:
        "<b>Required scope: </b><code>command_labels:write</code>\n\nAdds a label to a teamspace's labels, after its existing labels. The user needs edit access to the teamspace's Labels field. The gid of a project that isn't a teamspace returns 404. Returns the full record of the new label.",
      tags: ['Command Labels'],
      operationId: 'createCommandLabel',
      responses: {
        '201': {
          description: 'Successfully created the label.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandLabelCompactSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_labels:write'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['color', 'name']))),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandLabelCreateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/labels/:label_gid',
    describeRoute({
      summary: 'Delete a label',
      description:
        "<b>Required scope: </b><code>command_labels:delete</code>\n\nRemoves a label from a teamspace's labels. Tickets that have the label stop showing it. The user needs edit access to the teamspace's Labels field. A gid that isn't one of the teamspace's labels returns 404. Returns an empty data record.",
      tags: ['Command Labels'],
      operationId: 'deleteCommandLabel',
      security: [{ personalAccessToken: [] }, { oauth2: ['command_labels:delete'] }],
      responses: {
        '200': {
          description: 'Successfully deleted the label.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ label_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamspace: Schema.String,
          opt_pretty: Schema.optionalKey(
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
  .get(
    '/command/releases',
    describeRoute({
      summary: 'Get releases in a workspace',
      description:
        '<b>Required scope: </b><code>command_releases:read</code>\n\nReturns compact records for the Command releases in a workspace that the user can see. Pass `teamspace` to only return releases linked to that teamspace, and `name` to only return releases whose name contains that text.',
      tags: ['Command Releases'],
      operationId: 'getCommandReleases',
      responses: {
        '200': {
          description: 'Successfully retrieved the releases.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CommandReleaseCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:read'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          workspace: Schema.String,
          teamspace: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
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
                    'completed_at',
                    'created_at',
                    'description',
                    'due_on',
                    'forecast',
                    'html_description',
                    'is_completed',
                    'modified_at',
                    'name',
                    'offset',
                    'owner',
                    'owner.name',
                    'path',
                    'permalink_url',
                    'start_on',
                    'status',
                    'teamspaces',
                    'teamspaces.is_archived',
                    'teamspaces.name',
                    'uri',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases',
    describeRoute({
      summary: 'Create a release',
      description:
        '<b>Required scope: </b><code>command_releases:write</code>\n\nCreates a Command release the way the web app does and links it to the teamspaces sent. New releases are visible to their members only. Returns the full record of the new release.',
      tags: ['Command Releases'],
      operationId: 'createCommandRelease',
      responses: {
        '201': {
          description: 'Successfully created the release.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'completed_at',
                    'created_at',
                    'description',
                    'due_on',
                    'forecast',
                    'html_description',
                    'is_completed',
                    'modified_at',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'start_on',
                    'status',
                    'teamspaces',
                    'teamspaces.is_archived',
                    'teamspaces.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseCreateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/releases/:release_gid',
    describeRoute({
      summary: 'Get a release',
      description:
        "<b>Required scope: </b><code>command_releases:read</code>\n\nReturns the full record for a single Command release. The gid of a project that isn't a release returns 404.",
      tags: ['Command Releases'],
      operationId: 'getCommandRelease',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested release.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ release_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'completed_at',
                    'created_at',
                    'description',
                    'due_on',
                    'forecast',
                    'html_description',
                    'is_completed',
                    'modified_at',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'start_on',
                    'status',
                    'teamspaces',
                    'teamspaces.is_archived',
                    'teamspaces.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/releases/:release_gid',
    describeRoute({
      summary: 'Update a release',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a project that isn't a release returns 404. Returns the full record of the updated release.",
      tags: ['Command Releases'],
      operationId: 'updateCommandRelease',
      responses: {
        '200': {
          description: 'Successfully updated the release.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ release_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'completed_at',
                    'created_at',
                    'description',
                    'due_on',
                    'forecast',
                    'html_description',
                    'is_completed',
                    'modified_at',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'start_on',
                    'status',
                    'teamspaces',
                    'teamspaces.is_archived',
                    'teamspaces.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseUpdateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/releases/:release_gid',
    describeRoute({
      summary: 'Delete a release',
      description:
        "<b>Required scope: </b><code>command_releases:delete</code>\n\nMoves the release to the trash, where it can be restored, as deleting a project does. Allowed for release admins and organization admins. The gid of a project that isn't a release returns 404. Returns an empty data record.",
      tags: ['Command Releases'],
      operationId: 'deleteCommandRelease',
      responses: {
        '200': {
          description: 'Successfully deleted the release.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:delete'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ release_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
  .get(
    '/command/releases/:release_gid/tickets',
    describeRoute({
      summary: 'Get tickets in a release',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns compact records for the Command tickets in a release, including tickets without a teamspace. The gid of a project that isn't a release returns 404.",
      tags: ['Command Releases'],
      operationId: 'getCommandReleaseTickets',
      responses: {
        '200': {
          description: 'Successfully retrieved the tickets in the release.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CommandTicketCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ release_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completed_since: Schema.optionalKey(Schema.String),
          modified_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          opt_pretty: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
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
                    'assignee',
                    'assignee.name',
                    'code_changes',
                    'code_changes.author',
                    'code_changes.author.username',
                    'code_changes.coding_agent_session',
                    'code_changes.coding_agent_session.status',
                    'code_changes.created_at',
                    'code_changes.merged_at',
                    'code_changes.number',
                    'code_changes.provider',
                    'code_changes.repository',
                    'code_changes.repository.name',
                    'code_changes.repository.url',
                    'code_changes.state',
                    'code_changes.title',
                    'code_changes.url',
                    'coding_agent_sessions',
                    'coding_agent_sessions.status',
                    'completed_at',
                    'created_at',
                    'delegated_coding_agents',
                    'delegated_coding_agents.name',
                    'dependencies',
                    'dependents',
                    'description',
                    'html_description',
                    'is_completed',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'offset',
                    'path',
                    'permalink_url',
                    'predicted_completion_on',
                    'predicted_start_on',
                    'releases',
                    'releases.name',
                    'short_id',
                    'size',
                    'teamspace',
                    'teamspace.is_archived',
                    'teamspace.name',
                    'todos',
                    'todos.name',
                    'type',
                    'uri',
                    'work_stage',
                    'work_stage.category',
                    'work_stage.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/tickets/add',
    describeRoute({
      summary: 'Add tickets to a release',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nAdds tickets to the release. Adding a ticket links the release to the ticket's teamspace if it isn't linked yet. Tickets already in the release are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      tags: ['Command Releases'],
      operationId: 'addCommandReleaseTickets',
      responses: {
        '200': {
          description: 'Successfully added the tickets to the release.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ release_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'completed_at',
                    'created_at',
                    'description',
                    'due_on',
                    'forecast',
                    'html_description',
                    'is_completed',
                    'modified_at',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'start_on',
                    'status',
                    'teamspaces',
                    'teamspaces.is_archived',
                    'teamspaces.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseTicketsRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/tickets/remove',
    describeRoute({
      summary: 'Remove tickets from a release',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nRemoves tickets from the release. The tickets stay in their teamspaces. A ticket without a teamspace can't be removed from its last release. Tickets that aren't in the release are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      tags: ['Command Releases'],
      operationId: 'removeCommandReleaseTickets',
      responses: {
        '200': {
          description: 'Successfully removed the tickets from the release.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ release_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'completed_at',
                    'created_at',
                    'description',
                    'due_on',
                    'forecast',
                    'html_description',
                    'is_completed',
                    'modified_at',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'start_on',
                    'status',
                    'teamspaces',
                    'teamspaces.is_archived',
                    'teamspaces.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseTicketsRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/teamspaces/add',
    describeRoute({
      summary: 'Link a release to teamspaces',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nLinks the release to teamspaces. Linking needs admin access to the release and edit access to each teamspace. Members of a linked teamspace get access to the release. Teamspaces already linked are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      tags: ['Command Releases'],
      operationId: 'addCommandReleaseTeamspaces',
      responses: {
        '200': {
          description: 'Successfully linked the release to the teamspaces.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ release_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'completed_at',
                    'created_at',
                    'description',
                    'due_on',
                    'forecast',
                    'html_description',
                    'is_completed',
                    'modified_at',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'start_on',
                    'status',
                    'teamspaces',
                    'teamspaces.is_archived',
                    'teamspaces.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseTeamspacesRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/releases/:release_gid/teamspaces/remove',
    describeRoute({
      summary: 'Unlink a release from teamspaces',
      description:
        "<b>Required scope: </b><code>command_releases:write</code>\n\nUnlinks the release from teamspaces. Unlinking needs edit access to the release and to each teamspace. It also removes that teamspace's tickets from the release; the tickets stay in their teamspace. Teamspaces that aren't linked are ignored. The gid of a project that isn't a release returns 404. Returns the full record of the release.",
      tags: ['Command Releases'],
      operationId: 'removeCommandReleaseTeamspaces',
      responses: {
        '200': {
          description: 'Successfully unlinked the release from the teamspaces.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandReleaseResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_releases:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ release_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'completed_at',
                    'created_at',
                    'description',
                    'due_on',
                    'forecast',
                    'html_description',
                    'is_completed',
                    'modified_at',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'start_on',
                    'status',
                    'teamspaces',
                    'teamspaces.is_archived',
                    'teamspaces.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandReleaseTeamspacesRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces',
    describeRoute({
      summary: 'Get teamspaces in a workspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:read</code>\n\nReturns compact records for the Command teamspaces in a workspace that you can see. Trashed teamspaces aren't included. Use `is_archived` to filter by archived state; when omitted, both archived and non-archived teamspaces are returned.",
      tags: ['Command Teamspaces'],
      operationId: 'getCommandTeamspaces',
      responses: {
        '200': {
          description: 'Successfully retrieved the teamspaces.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CommandTeamspaceCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:read'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          workspace: Schema.String,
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          is_archived: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'created_at',
                    'current_cycle',
                    'current_cycle.end_on',
                    'current_cycle.start_on',
                    'cycle_length_weeks',
                    'cycle_start_on',
                    'description',
                    'html_description',
                    'is_archived',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'offset',
                    'owner',
                    'owner.name',
                    'path',
                    'permalink_url',
                    'ticket_prefix',
                    'uri',
                    'work_stages',
                    'work_stages.category',
                    'work_stages.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/teamspaces',
    describeRoute({
      summary: 'Create a teamspace',
      description:
        '<b>Required scope: </b><code>command_teamspaces:write</code>\n\nCreates a Command teamspace and sets it up the way the web app does: its board view, the Command fields (ticket type, work stage, releases, ticket ID and predicted dates) and the Insights dashboard. The Insights dashboard can finish setting up shortly after the response. Returns the full record of the new teamspace.',
      tags: ['Command Teamspaces'],
      operationId: 'createCommandTeamspace',
      responses: {
        '201': {
          description: 'Successfully created the teamspace.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTeamspaceResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:write'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'created_at',
                    'current_cycle',
                    'current_cycle.end_on',
                    'current_cycle.start_on',
                    'cycle_length_weeks',
                    'cycle_start_on',
                    'description',
                    'html_description',
                    'is_archived',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'ticket_prefix',
                    'work_stages',
                    'work_stages.category',
                    'work_stages.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTeamspaceCreateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/teamspaces/:teamspace_gid',
    describeRoute({
      summary: 'Get a teamspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:read</code>\n\nReturns the full record for a single Command teamspace. The gid of a project that isn't a teamspace returns 404.",
      tags: ['Command Teamspaces'],
      operationId: 'getCommandTeamspace',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested teamspace.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTeamspaceResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamspace_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'created_at',
                    'current_cycle',
                    'current_cycle.end_on',
                    'current_cycle.start_on',
                    'cycle_length_weeks',
                    'cycle_start_on',
                    'description',
                    'html_description',
                    'is_archived',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'ticket_prefix',
                    'work_stages',
                    'work_stages.category',
                    'work_stages.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/teamspaces/:teamspace_gid',
    describeRoute({
      summary: 'Update a teamspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:write</code>\n\nUpdates the fields sent; fields left out keep their values. Needs edit access to the teamspace, and the cycle fields need permission to change the teamspace's settings. The gid of a project that isn't a teamspace returns 404. Returns the full record of the updated teamspace.",
      tags: ['Command Teamspaces'],
      operationId: 'updateCommandTeamspace',
      responses: {
        '200': {
          description: 'Successfully updated the teamspace.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTeamspaceResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamspace_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'created_at',
                    'current_cycle',
                    'current_cycle.end_on',
                    'current_cycle.start_on',
                    'cycle_length_weeks',
                    'cycle_start_on',
                    'description',
                    'html_description',
                    'is_archived',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'owner',
                    'owner.name',
                    'permalink_url',
                    'ticket_prefix',
                    'work_stages',
                    'work_stages.category',
                    'work_stages.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTeamspaceUpdateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/teamspaces/:teamspace_gid',
    describeRoute({
      summary: 'Delete a teamspace',
      description:
        "<b>Required scope: </b><code>command_teamspaces:delete</code>\n\nMoves the teamspace to the trash, where it can be restored, as deleting a project does. Allowed for teamspace admins with full Command access and for organization admins. The gid of a project that isn't a teamspace returns 404. Returns an empty data record.",
      tags: ['Command Teamspaces'],
      operationId: 'deleteCommandTeamspace',
      responses: {
        '200': {
          description: 'Successfully deleted the teamspace.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_teamspaces:delete'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamspace_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
  .get(
    '/command/teamspaces/:teamspace_gid/tickets',
    describeRoute({
      summary: 'Get tickets in a teamspace',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns compact records for the Command tickets in a teamspace. Filters combine with AND. With filters, a page can hold fewer than `limit` tickets, or none, while `next_page` is still set, so keep following `next_page` until it's `null`. The gid of a project that isn't a teamspace returns 404.",
      tags: ['Command Teamspaces'],
      operationId: 'getCommandTeamspaceTickets',
      responses: {
        '200': {
          description: 'Successfully retrieved the tickets in the teamspace.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Array(CommandTicketCompactSchema)),
                    next_page: Schema.optionalKey(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamspace_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completed_since: Schema.optionalKey(Schema.String),
          modified_since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['feature', 'bug', 'chore'])),
          work_stage: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.String),
          assignee: Schema.optionalKey(Schema.String),
          releases: Schema.optionalKey(Schema.String),
          is_completed: Schema.optionalKey(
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
          opt_pretty: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          offset: Schema.optionalKey(Schema.String),
          opt_fields: Schema.optionalKey(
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
                    'assignee',
                    'assignee.name',
                    'code_changes',
                    'code_changes.author',
                    'code_changes.author.username',
                    'code_changes.coding_agent_session',
                    'code_changes.coding_agent_session.status',
                    'code_changes.created_at',
                    'code_changes.merged_at',
                    'code_changes.number',
                    'code_changes.provider',
                    'code_changes.repository',
                    'code_changes.repository.name',
                    'code_changes.repository.url',
                    'code_changes.state',
                    'code_changes.title',
                    'code_changes.url',
                    'coding_agent_sessions',
                    'coding_agent_sessions.status',
                    'completed_at',
                    'created_at',
                    'delegated_coding_agents',
                    'delegated_coding_agents.name',
                    'dependencies',
                    'dependents',
                    'description',
                    'html_description',
                    'is_completed',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'offset',
                    'path',
                    'permalink_url',
                    'predicted_completion_on',
                    'predicted_start_on',
                    'releases',
                    'releases.name',
                    'short_id',
                    'size',
                    'teamspace',
                    'teamspace.is_archived',
                    'teamspace.name',
                    'todos',
                    'todos.name',
                    'type',
                    'uri',
                    'work_stage',
                    'work_stage.category',
                    'work_stage.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets',
    describeRoute({
      summary: 'Create a ticket',
      description:
        '<b>Required scope: </b><code>command_tickets:write</code>\n\nCreates a ticket that is fully set up when the response returns. Send `teamspace`, `releases` or both. Returns the full record of the new ticket.',
      tags: ['Command Tickets'],
      operationId: 'createCommandTicket',
      responses: {
        '201': {
          description: 'Successfully created the ticket.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTicketResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'assignee',
                    'assignee.name',
                    'code_changes',
                    'code_changes.author',
                    'code_changes.author.username',
                    'code_changes.coding_agent_session',
                    'code_changes.coding_agent_session.status',
                    'code_changes.created_at',
                    'code_changes.merged_at',
                    'code_changes.number',
                    'code_changes.provider',
                    'code_changes.repository',
                    'code_changes.repository.name',
                    'code_changes.repository.url',
                    'code_changes.state',
                    'code_changes.title',
                    'code_changes.url',
                    'coding_agent_sessions',
                    'coding_agent_sessions.status',
                    'completed_at',
                    'created_at',
                    'delegated_coding_agents',
                    'delegated_coding_agents.name',
                    'dependencies',
                    'dependents',
                    'description',
                    'html_description',
                    'is_completed',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'permalink_url',
                    'predicted_completion_on',
                    'predicted_start_on',
                    'releases',
                    'releases.name',
                    'short_id',
                    'size',
                    'teamspace',
                    'teamspace.is_archived',
                    'teamspace.name',
                    'todos',
                    'todos.name',
                    'type',
                    'work_stage',
                    'work_stage.category',
                    'work_stage.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTicketCreateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/tickets/:ticket_gid',
    describeRoute({
      summary: 'Get a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns the full record for a single Command ticket. The gid of a task that isn't a ticket returns 404.",
      tags: ['Command Tickets'],
      operationId: 'getCommandTicket',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested ticket.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTicketResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'assignee',
                    'assignee.name',
                    'code_changes',
                    'code_changes.author',
                    'code_changes.author.username',
                    'code_changes.coding_agent_session',
                    'code_changes.coding_agent_session.status',
                    'code_changes.created_at',
                    'code_changes.merged_at',
                    'code_changes.number',
                    'code_changes.provider',
                    'code_changes.repository',
                    'code_changes.repository.name',
                    'code_changes.repository.url',
                    'code_changes.state',
                    'code_changes.title',
                    'code_changes.url',
                    'coding_agent_sessions',
                    'coding_agent_sessions.status',
                    'completed_at',
                    'created_at',
                    'delegated_coding_agents',
                    'delegated_coding_agents.name',
                    'dependencies',
                    'dependents',
                    'description',
                    'html_description',
                    'is_completed',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'permalink_url',
                    'predicted_completion_on',
                    'predicted_start_on',
                    'releases',
                    'releases.name',
                    'short_id',
                    'size',
                    'teamspace',
                    'teamspace.is_archived',
                    'teamspace.name',
                    'todos',
                    'todos.name',
                    'type',
                    'work_stage',
                    'work_stage.category',
                    'work_stage.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/tickets/:ticket_gid',
    describeRoute({
      summary: 'Update a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a task that isn't a ticket returns 404. Returns the full record of the updated ticket.",
      tags: ['Command Tickets'],
      operationId: 'updateCommandTicket',
      responses: {
        '200': {
          description: 'Successfully updated the ticket.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTicketResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'assignee',
                    'assignee.name',
                    'code_changes',
                    'code_changes.author',
                    'code_changes.author.username',
                    'code_changes.coding_agent_session',
                    'code_changes.coding_agent_session.status',
                    'code_changes.created_at',
                    'code_changes.merged_at',
                    'code_changes.number',
                    'code_changes.provider',
                    'code_changes.repository',
                    'code_changes.repository.name',
                    'code_changes.repository.url',
                    'code_changes.state',
                    'code_changes.title',
                    'code_changes.url',
                    'coding_agent_sessions',
                    'coding_agent_sessions.status',
                    'completed_at',
                    'created_at',
                    'delegated_coding_agents',
                    'delegated_coding_agents.name',
                    'dependencies',
                    'dependents',
                    'description',
                    'html_description',
                    'is_completed',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'permalink_url',
                    'predicted_completion_on',
                    'predicted_start_on',
                    'releases',
                    'releases.name',
                    'short_id',
                    'size',
                    'teamspace',
                    'teamspace.is_archived',
                    'teamspace.name',
                    'todos',
                    'todos.name',
                    'type',
                    'work_stage',
                    'work_stage.category',
                    'work_stage.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTicketUpdateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/tickets/:ticket_gid',
    describeRoute({
      summary: 'Delete a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:delete</code>\n\nMoves the ticket to the trash, where it can be restored, as deleting a task does. The gid of a task that isn't a ticket returns 404. Returns an empty data record.",
      tags: ['Command Tickets'],
      operationId: 'deleteCommandTicket',
      responses: {
        '200': {
          description: 'Successfully deleted the ticket.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:delete'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
  .post(
    '/command/tickets/:ticket_gid/labels/add',
    describeRoute({
      summary: 'Add labels to a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nAdds labels from the ticket's teamspace to the ticket. Labels already on the ticket are ignored. The gid of a task that isn't a ticket returns 404. Returns the full record of the ticket.",
      tags: ['Command Tickets'],
      operationId: 'addCommandTicketLabels',
      responses: {
        '200': {
          description: 'Successfully added the labels to the ticket.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTicketResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'assignee',
                    'assignee.name',
                    'code_changes',
                    'code_changes.author',
                    'code_changes.author.username',
                    'code_changes.coding_agent_session',
                    'code_changes.coding_agent_session.status',
                    'code_changes.created_at',
                    'code_changes.merged_at',
                    'code_changes.number',
                    'code_changes.provider',
                    'code_changes.repository',
                    'code_changes.repository.name',
                    'code_changes.repository.url',
                    'code_changes.state',
                    'code_changes.title',
                    'code_changes.url',
                    'coding_agent_sessions',
                    'coding_agent_sessions.status',
                    'completed_at',
                    'created_at',
                    'delegated_coding_agents',
                    'delegated_coding_agents.name',
                    'dependencies',
                    'dependents',
                    'description',
                    'html_description',
                    'is_completed',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'permalink_url',
                    'predicted_completion_on',
                    'predicted_start_on',
                    'releases',
                    'releases.name',
                    'short_id',
                    'size',
                    'teamspace',
                    'teamspace.is_archived',
                    'teamspace.name',
                    'todos',
                    'todos.name',
                    'type',
                    'work_stage',
                    'work_stage.category',
                    'work_stage.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTicketLabelsRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/command/tickets/:ticket_gid/labels/remove',
    describeRoute({
      summary: 'Remove labels from a ticket',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nRemoves labels from the ticket. Labels that aren't on the ticket are ignored. The gid of a task that isn't a ticket returns 404. Returns the full record of the ticket.",
      tags: ['Command Tickets'],
      operationId: 'removeCommandTicketLabels',
      responses: {
        '200': {
          description: 'Successfully removed the labels from the ticket.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTicketResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'assignee',
                    'assignee.name',
                    'code_changes',
                    'code_changes.author',
                    'code_changes.author.username',
                    'code_changes.coding_agent_session',
                    'code_changes.coding_agent_session.status',
                    'code_changes.created_at',
                    'code_changes.merged_at',
                    'code_changes.number',
                    'code_changes.provider',
                    'code_changes.repository',
                    'code_changes.repository.name',
                    'code_changes.repository.url',
                    'code_changes.state',
                    'code_changes.title',
                    'code_changes.url',
                    'coding_agent_sessions',
                    'coding_agent_sessions.status',
                    'completed_at',
                    'created_at',
                    'delegated_coding_agents',
                    'delegated_coding_agents.name',
                    'dependencies',
                    'dependents',
                    'description',
                    'html_description',
                    'is_completed',
                    'labels',
                    'labels.color',
                    'labels.name',
                    'modified_at',
                    'name',
                    'permalink_url',
                    'predicted_completion_on',
                    'predicted_start_on',
                    'releases',
                    'releases.name',
                    'short_id',
                    'size',
                    'teamspace',
                    'teamspace.is_archived',
                    'teamspace.name',
                    'todos',
                    'todos.name',
                    'type',
                    'work_stage',
                    'work_stage.category',
                    'work_stage.name',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTicketLabelsRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/command/todos/:todo_gid',
    describeRoute({
      summary: 'Get a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:read</code>\n\nReturns the full record for a single Command to-do. The gid of a task that isn't a to-do returns 404.",
      tags: ['Command To-dos'],
      operationId: 'getCommandTodo',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested to-do.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTodoResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ todo_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'assignee',
                    'assignee.name',
                    'completed_at',
                    'created_at',
                    'delegated_coding_agents',
                    'delegated_coding_agents.name',
                    'is_completed',
                    'modified_at',
                    'name',
                    'ticket',
                    'ticket.name',
                    'ticket.short_id',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/command/todos/:todo_gid',
    describeRoute({
      summary: 'Update a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nUpdates the fields sent; fields left out keep their values. The gid of a task that isn't a to-do returns 404. Returns the full record of the updated to-do.",
      tags: ['Command To-dos'],
      operationId: 'updateCommandTodo',
      responses: {
        '200': {
          description: 'Successfully updated the to-do.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTodoResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ todo_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'assignee',
                    'assignee.name',
                    'completed_at',
                    'created_at',
                    'delegated_coding_agents',
                    'delegated_coding_agents.name',
                    'is_completed',
                    'modified_at',
                    'name',
                    'ticket',
                    'ticket.name',
                    'ticket.short_id',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTodoUpdateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/command/todos/:todo_gid',
    describeRoute({
      summary: 'Delete a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:delete</code>\n\nMoves the to-do to the trash, where it can be restored, as deleting a task does. The gid of a task that isn't a to-do returns 404. Returns an empty data record.",
      tags: ['Command To-dos'],
      operationId: 'deleteCommandTodo',
      responses: {
        '200': {
          description: 'Successfully deleted the to-do.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:delete'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ todo_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
  .post(
    '/command/tickets/:ticket_gid/todos',
    describeRoute({
      summary: 'Create a to-do',
      description:
        "<b>Required scope: </b><code>command_tickets:write</code>\n\nCreates a to-do on the ticket. Without `insert_before` or `insert_after`, the to-do goes at the end of the ticket's to-dos. A ticket can have at most 45 to-dos. Returns the full record of the new to-do.",
      tags: ['Command To-dos'],
      operationId: 'createCommandTodo',
      responses: {
        '201': {
          description: 'Successfully created the to-do.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(CommandTodoResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['command_tickets:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_gid: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(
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
          opt_fields: Schema.optionalKey(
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
                    'assignee',
                    'assignee.name',
                    'completed_at',
                    'created_at',
                    'delegated_coding_agents',
                    'delegated_coding_agents.name',
                    'is_completed',
                    'modified_at',
                    'name',
                    'ticket',
                    'ticket.name',
                    'ticket.short_id',
                    'workspace',
                    'workspace.name',
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(CommandTodoCreateRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
