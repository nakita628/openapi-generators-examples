import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandCodingAgentSessionResponseSchema) }),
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
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('coding_agent'),
                Type.Literal('coding_agent.name'),
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('external_url'),
                Type.Literal('fail_reason'),
                Type.Literal('status'),
                Type.Literal('target'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(CommandCodingAgentSessionCreateRequestSchema) }),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandCodingAgentSessionResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ session_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('coding_agent'),
                Type.Literal('coding_agent.name'),
                Type.Literal('created_at'),
                Type.Literal('created_by'),
                Type.Literal('created_by.name'),
                Type.Literal('external_url'),
                Type.Literal('fail_reason'),
                Type.Literal('status'),
                Type.Literal('target'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(CommandCodingAgentCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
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
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('uri'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandLabelCompactSchema) })),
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
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(Type.Union([Type.Literal('color'), Type.Literal('name')])),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandLabelCreateRequestSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EmptyResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ label_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamspace: Type.String(),
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(CommandReleaseCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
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
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          workspace: Type.String(),
          teamspace: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('due_on'),
                Type.Literal('forecast'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('path'),
                Type.Literal('permalink_url'),
                Type.Literal('start_on'),
                Type.Literal('status'),
                Type.Literal('teamspaces'),
                Type.Literal('teamspaces.is_archived'),
                Type.Literal('teamspaces.name'),
                Type.Literal('uri'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandReleaseResponseSchema) }),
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
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('due_on'),
                Type.Literal('forecast'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('permalink_url'),
                Type.Literal('start_on'),
                Type.Literal('status'),
                Type.Literal('teamspaces'),
                Type.Literal('teamspaces.is_archived'),
                Type.Literal('teamspaces.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandReleaseCreateRequestSchema) })),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandReleaseResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ release_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('due_on'),
                Type.Literal('forecast'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('permalink_url'),
                Type.Literal('start_on'),
                Type.Literal('status'),
                Type.Literal('teamspaces'),
                Type.Literal('teamspaces.is_archived'),
                Type.Literal('teamspaces.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandReleaseResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ release_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('due_on'),
                Type.Literal('forecast'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('permalink_url'),
                Type.Literal('start_on'),
                Type.Literal('status'),
                Type.Literal('teamspaces'),
                Type.Literal('teamspaces.is_archived'),
                Type.Literal('teamspaces.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandReleaseUpdateRequestSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EmptyResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ release_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(CommandTicketCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ release_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          completed_since: Type.Optional(Type.String()),
          modified_since: Type.Optional(Type.String({ format: 'date-time' })),
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('code_changes'),
                Type.Literal('code_changes.author'),
                Type.Literal('code_changes.author.username'),
                Type.Literal('code_changes.coding_agent_session'),
                Type.Literal('code_changes.coding_agent_session.status'),
                Type.Literal('code_changes.created_at'),
                Type.Literal('code_changes.merged_at'),
                Type.Literal('code_changes.number'),
                Type.Literal('code_changes.provider'),
                Type.Literal('code_changes.repository'),
                Type.Literal('code_changes.repository.name'),
                Type.Literal('code_changes.repository.url'),
                Type.Literal('code_changes.state'),
                Type.Literal('code_changes.title'),
                Type.Literal('code_changes.url'),
                Type.Literal('coding_agent_sessions'),
                Type.Literal('coding_agent_sessions.status'),
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('delegated_coding_agents'),
                Type.Literal('delegated_coding_agents.name'),
                Type.Literal('dependencies'),
                Type.Literal('dependents'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('permalink_url'),
                Type.Literal('predicted_completion_on'),
                Type.Literal('predicted_start_on'),
                Type.Literal('releases'),
                Type.Literal('releases.name'),
                Type.Literal('short_id'),
                Type.Literal('size'),
                Type.Literal('teamspace'),
                Type.Literal('teamspace.is_archived'),
                Type.Literal('teamspace.name'),
                Type.Literal('todos'),
                Type.Literal('todos.name'),
                Type.Literal('type'),
                Type.Literal('uri'),
                Type.Literal('work_stage'),
                Type.Literal('work_stage.category'),
                Type.Literal('work_stage.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandReleaseResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ release_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('due_on'),
                Type.Literal('forecast'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('permalink_url'),
                Type.Literal('start_on'),
                Type.Literal('status'),
                Type.Literal('teamspaces'),
                Type.Literal('teamspaces.is_archived'),
                Type.Literal('teamspaces.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandReleaseTicketsRequestSchema) })),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandReleaseResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ release_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('due_on'),
                Type.Literal('forecast'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('permalink_url'),
                Type.Literal('start_on'),
                Type.Literal('status'),
                Type.Literal('teamspaces'),
                Type.Literal('teamspaces.is_archived'),
                Type.Literal('teamspaces.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandReleaseTicketsRequestSchema) })),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandReleaseResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ release_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('due_on'),
                Type.Literal('forecast'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('permalink_url'),
                Type.Literal('start_on'),
                Type.Literal('status'),
                Type.Literal('teamspaces'),
                Type.Literal('teamspaces.is_archived'),
                Type.Literal('teamspaces.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(CommandReleaseTeamspacesRequestSchema) }),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandReleaseResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ release_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('description'),
                Type.Literal('due_on'),
                Type.Literal('forecast'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('permalink_url'),
                Type.Literal('start_on'),
                Type.Literal('status'),
                Type.Literal('teamspaces'),
                Type.Literal('teamspaces.is_archived'),
                Type.Literal('teamspaces.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(CommandReleaseTeamspacesRequestSchema) }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(CommandTeamspaceCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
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
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          workspace: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
          offset: Type.Optional(Type.String()),
          is_archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('current_cycle'),
                Type.Literal('current_cycle.end_on'),
                Type.Literal('current_cycle.start_on'),
                Type.Literal('cycle_length_weeks'),
                Type.Literal('cycle_start_on'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_archived'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('path'),
                Type.Literal('permalink_url'),
                Type.Literal('ticket_prefix'),
                Type.Literal('uri'),
                Type.Literal('work_stages'),
                Type.Literal('work_stages.category'),
                Type.Literal('work_stages.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandTeamspaceResponseSchema) }),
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
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('current_cycle'),
                Type.Literal('current_cycle.end_on'),
                Type.Literal('current_cycle.start_on'),
                Type.Literal('cycle_length_weeks'),
                Type.Literal('cycle_start_on'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_archived'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('permalink_url'),
                Type.Literal('ticket_prefix'),
                Type.Literal('work_stages'),
                Type.Literal('work_stages.category'),
                Type.Literal('work_stages.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTeamspaceCreateRequestSchema) })),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandTeamspaceResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ teamspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('current_cycle'),
                Type.Literal('current_cycle.end_on'),
                Type.Literal('current_cycle.start_on'),
                Type.Literal('cycle_length_weeks'),
                Type.Literal('cycle_start_on'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_archived'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('permalink_url'),
                Type.Literal('ticket_prefix'),
                Type.Literal('work_stages'),
                Type.Literal('work_stages.category'),
                Type.Literal('work_stages.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandTeamspaceResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ teamspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('created_at'),
                Type.Literal('current_cycle'),
                Type.Literal('current_cycle.end_on'),
                Type.Literal('current_cycle.start_on'),
                Type.Literal('cycle_length_weeks'),
                Type.Literal('cycle_start_on'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_archived'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('owner'),
                Type.Literal('owner.name'),
                Type.Literal('permalink_url'),
                Type.Literal('ticket_prefix'),
                Type.Literal('work_stages'),
                Type.Literal('work_stages.category'),
                Type.Literal('work_stages.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTeamspaceUpdateRequestSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EmptyResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ teamspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(CommandTicketCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ teamspace_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          completed_since: Type.Optional(Type.String()),
          modified_since: Type.Optional(Type.String({ format: 'date-time' })),
          type: Type.Optional(
            Type.Union([Type.Literal('feature'), Type.Literal('bug'), Type.Literal('chore')]),
          ),
          work_stage: Type.Optional(Type.String()),
          labels: Type.Optional(Type.String()),
          assignee: Type.Optional(Type.String()),
          releases: Type.Optional(Type.String()),
          is_completed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('code_changes'),
                Type.Literal('code_changes.author'),
                Type.Literal('code_changes.author.username'),
                Type.Literal('code_changes.coding_agent_session'),
                Type.Literal('code_changes.coding_agent_session.status'),
                Type.Literal('code_changes.created_at'),
                Type.Literal('code_changes.merged_at'),
                Type.Literal('code_changes.number'),
                Type.Literal('code_changes.provider'),
                Type.Literal('code_changes.repository'),
                Type.Literal('code_changes.repository.name'),
                Type.Literal('code_changes.repository.url'),
                Type.Literal('code_changes.state'),
                Type.Literal('code_changes.title'),
                Type.Literal('code_changes.url'),
                Type.Literal('coding_agent_sessions'),
                Type.Literal('coding_agent_sessions.status'),
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('delegated_coding_agents'),
                Type.Literal('delegated_coding_agents.name'),
                Type.Literal('dependencies'),
                Type.Literal('dependents'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('permalink_url'),
                Type.Literal('predicted_completion_on'),
                Type.Literal('predicted_start_on'),
                Type.Literal('releases'),
                Type.Literal('releases.name'),
                Type.Literal('short_id'),
                Type.Literal('size'),
                Type.Literal('teamspace'),
                Type.Literal('teamspace.is_archived'),
                Type.Literal('teamspace.name'),
                Type.Literal('todos'),
                Type.Literal('todos.name'),
                Type.Literal('type'),
                Type.Literal('uri'),
                Type.Literal('work_stage'),
                Type.Literal('work_stage.category'),
                Type.Literal('work_stage.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandTicketResponseSchema) }),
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
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('code_changes'),
                Type.Literal('code_changes.author'),
                Type.Literal('code_changes.author.username'),
                Type.Literal('code_changes.coding_agent_session'),
                Type.Literal('code_changes.coding_agent_session.status'),
                Type.Literal('code_changes.created_at'),
                Type.Literal('code_changes.merged_at'),
                Type.Literal('code_changes.number'),
                Type.Literal('code_changes.provider'),
                Type.Literal('code_changes.repository'),
                Type.Literal('code_changes.repository.name'),
                Type.Literal('code_changes.repository.url'),
                Type.Literal('code_changes.state'),
                Type.Literal('code_changes.title'),
                Type.Literal('code_changes.url'),
                Type.Literal('coding_agent_sessions'),
                Type.Literal('coding_agent_sessions.status'),
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('delegated_coding_agents'),
                Type.Literal('delegated_coding_agents.name'),
                Type.Literal('dependencies'),
                Type.Literal('dependents'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('permalink_url'),
                Type.Literal('predicted_completion_on'),
                Type.Literal('predicted_start_on'),
                Type.Literal('releases'),
                Type.Literal('releases.name'),
                Type.Literal('short_id'),
                Type.Literal('size'),
                Type.Literal('teamspace'),
                Type.Literal('teamspace.is_archived'),
                Type.Literal('teamspace.name'),
                Type.Literal('todos'),
                Type.Literal('todos.name'),
                Type.Literal('type'),
                Type.Literal('work_stage'),
                Type.Literal('work_stage.category'),
                Type.Literal('work_stage.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTicketCreateRequestSchema) })),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandTicketResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ ticket_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('code_changes'),
                Type.Literal('code_changes.author'),
                Type.Literal('code_changes.author.username'),
                Type.Literal('code_changes.coding_agent_session'),
                Type.Literal('code_changes.coding_agent_session.status'),
                Type.Literal('code_changes.created_at'),
                Type.Literal('code_changes.merged_at'),
                Type.Literal('code_changes.number'),
                Type.Literal('code_changes.provider'),
                Type.Literal('code_changes.repository'),
                Type.Literal('code_changes.repository.name'),
                Type.Literal('code_changes.repository.url'),
                Type.Literal('code_changes.state'),
                Type.Literal('code_changes.title'),
                Type.Literal('code_changes.url'),
                Type.Literal('coding_agent_sessions'),
                Type.Literal('coding_agent_sessions.status'),
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('delegated_coding_agents'),
                Type.Literal('delegated_coding_agents.name'),
                Type.Literal('dependencies'),
                Type.Literal('dependents'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('permalink_url'),
                Type.Literal('predicted_completion_on'),
                Type.Literal('predicted_start_on'),
                Type.Literal('releases'),
                Type.Literal('releases.name'),
                Type.Literal('short_id'),
                Type.Literal('size'),
                Type.Literal('teamspace'),
                Type.Literal('teamspace.is_archived'),
                Type.Literal('teamspace.name'),
                Type.Literal('todos'),
                Type.Literal('todos.name'),
                Type.Literal('type'),
                Type.Literal('work_stage'),
                Type.Literal('work_stage.category'),
                Type.Literal('work_stage.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandTicketResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ ticket_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('code_changes'),
                Type.Literal('code_changes.author'),
                Type.Literal('code_changes.author.username'),
                Type.Literal('code_changes.coding_agent_session'),
                Type.Literal('code_changes.coding_agent_session.status'),
                Type.Literal('code_changes.created_at'),
                Type.Literal('code_changes.merged_at'),
                Type.Literal('code_changes.number'),
                Type.Literal('code_changes.provider'),
                Type.Literal('code_changes.repository'),
                Type.Literal('code_changes.repository.name'),
                Type.Literal('code_changes.repository.url'),
                Type.Literal('code_changes.state'),
                Type.Literal('code_changes.title'),
                Type.Literal('code_changes.url'),
                Type.Literal('coding_agent_sessions'),
                Type.Literal('coding_agent_sessions.status'),
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('delegated_coding_agents'),
                Type.Literal('delegated_coding_agents.name'),
                Type.Literal('dependencies'),
                Type.Literal('dependents'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('permalink_url'),
                Type.Literal('predicted_completion_on'),
                Type.Literal('predicted_start_on'),
                Type.Literal('releases'),
                Type.Literal('releases.name'),
                Type.Literal('short_id'),
                Type.Literal('size'),
                Type.Literal('teamspace'),
                Type.Literal('teamspace.is_archived'),
                Type.Literal('teamspace.name'),
                Type.Literal('todos'),
                Type.Literal('todos.name'),
                Type.Literal('type'),
                Type.Literal('work_stage'),
                Type.Literal('work_stage.category'),
                Type.Literal('work_stage.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTicketUpdateRequestSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EmptyResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ ticket_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandTicketResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ ticket_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('code_changes'),
                Type.Literal('code_changes.author'),
                Type.Literal('code_changes.author.username'),
                Type.Literal('code_changes.coding_agent_session'),
                Type.Literal('code_changes.coding_agent_session.status'),
                Type.Literal('code_changes.created_at'),
                Type.Literal('code_changes.merged_at'),
                Type.Literal('code_changes.number'),
                Type.Literal('code_changes.provider'),
                Type.Literal('code_changes.repository'),
                Type.Literal('code_changes.repository.name'),
                Type.Literal('code_changes.repository.url'),
                Type.Literal('code_changes.state'),
                Type.Literal('code_changes.title'),
                Type.Literal('code_changes.url'),
                Type.Literal('coding_agent_sessions'),
                Type.Literal('coding_agent_sessions.status'),
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('delegated_coding_agents'),
                Type.Literal('delegated_coding_agents.name'),
                Type.Literal('dependencies'),
                Type.Literal('dependents'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('permalink_url'),
                Type.Literal('predicted_completion_on'),
                Type.Literal('predicted_start_on'),
                Type.Literal('releases'),
                Type.Literal('releases.name'),
                Type.Literal('short_id'),
                Type.Literal('size'),
                Type.Literal('teamspace'),
                Type.Literal('teamspace.is_archived'),
                Type.Literal('teamspace.name'),
                Type.Literal('todos'),
                Type.Literal('todos.name'),
                Type.Literal('type'),
                Type.Literal('work_stage'),
                Type.Literal('work_stage.category'),
                Type.Literal('work_stage.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTicketLabelsRequestSchema) })),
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
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(CommandTicketResponseSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ ticket_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('code_changes'),
                Type.Literal('code_changes.author'),
                Type.Literal('code_changes.author.username'),
                Type.Literal('code_changes.coding_agent_session'),
                Type.Literal('code_changes.coding_agent_session.status'),
                Type.Literal('code_changes.created_at'),
                Type.Literal('code_changes.merged_at'),
                Type.Literal('code_changes.number'),
                Type.Literal('code_changes.provider'),
                Type.Literal('code_changes.repository'),
                Type.Literal('code_changes.repository.name'),
                Type.Literal('code_changes.repository.url'),
                Type.Literal('code_changes.state'),
                Type.Literal('code_changes.title'),
                Type.Literal('code_changes.url'),
                Type.Literal('coding_agent_sessions'),
                Type.Literal('coding_agent_sessions.status'),
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('delegated_coding_agents'),
                Type.Literal('delegated_coding_agents.name'),
                Type.Literal('dependencies'),
                Type.Literal('dependents'),
                Type.Literal('description'),
                Type.Literal('html_description'),
                Type.Literal('is_completed'),
                Type.Literal('labels'),
                Type.Literal('labels.color'),
                Type.Literal('labels.name'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('permalink_url'),
                Type.Literal('predicted_completion_on'),
                Type.Literal('predicted_start_on'),
                Type.Literal('releases'),
                Type.Literal('releases.name'),
                Type.Literal('short_id'),
                Type.Literal('size'),
                Type.Literal('teamspace'),
                Type.Literal('teamspace.is_archived'),
                Type.Literal('teamspace.name'),
                Type.Literal('todos'),
                Type.Literal('todos.name'),
                Type.Literal('type'),
                Type.Literal('work_stage'),
                Type.Literal('work_stage.category'),
                Type.Literal('work_stage.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTicketLabelsRequestSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTodoResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ todo_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('delegated_coding_agents'),
                Type.Literal('delegated_coding_agents.name'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('ticket'),
                Type.Literal('ticket.name'),
                Type.Literal('ticket.short_id'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTodoResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ todo_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('delegated_coding_agents'),
                Type.Literal('delegated_coding_agents.name'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('ticket'),
                Type.Literal('ticket.name'),
                Type.Literal('ticket.short_id'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTodoUpdateRequestSchema) })),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(EmptyResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ todo_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTodoResponseSchema) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ ticket_gid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('assignee'),
                Type.Literal('assignee.name'),
                Type.Literal('completed_at'),
                Type.Literal('created_at'),
                Type.Literal('delegated_coding_agents'),
                Type.Literal('delegated_coding_agents.name'),
                Type.Literal('is_completed'),
                Type.Literal('modified_at'),
                Type.Literal('name'),
                Type.Literal('ticket'),
                Type.Literal('ticket.name'),
                Type.Literal('ticket.short_id'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ data: Type.Optional(CommandTodoCreateRequestSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
