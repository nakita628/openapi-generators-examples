import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  ExportSchema,
  TrelloIDSchema,
  MemberSchema,
  MembershipsSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PluginDataSchema,
  TagSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .post(
    '/organizations',
    describeRoute({
      tags: [],
      summary: 'Create a new Organization',
      description: 'Create a new Workspace',
      operationId: 'post-organizations',
      security: [{ OAuth2: ['write:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([OrganizationSchema])) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        displayName: v.string(),
        desc: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(3))),
        website: v.optional(v.pipe(v.string(), v.url())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id',
    describeRoute({
      tags: [],
      summary: 'Get an Organization',
      description: '',
      operationId: 'get-organizations-id',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id',
    describeRoute({
      tags: [],
      summary: 'Update an Organization',
      description: 'Update an organization',
      operationId: 'put-organizations-id',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          displayName: v.string(),
          desc: v.string(),
          website: v.string(),
          'prefs/associatedDomain': v.string(),
          'prefs/externalMembersDisabled': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'prefs/googleAppsVersion': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'prefs/boardVisibilityRestrict/org': v.string(),
          'prefs/boardVisibilityRestrict/private': v.string(),
          'prefs/boardVisibilityRestrict/public': v.string(),
          'prefs/orgInviteRestrict': v.string(),
          'prefs/permissionLevel': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id',
    describeRoute({
      tags: [],
      summary: 'Delete an Organization',
      description: 'Delete an Organization',
      operationId: 'delete-organizations-id',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get field on Organization',
      description: '',
      operationId: 'get-organizations-id-field',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/actions',
    describeRoute({
      tags: [],
      summary: 'Get Actions for Organization',
      description: 'List the actions on a Workspace',
      operationId: 'get-organizations-id-actions',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.array(ActionSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/boards',
    describeRoute({
      tags: [],
      summary: 'Get Boards in an Organization',
      description: 'List the boards in a Workspace',
      operationId: 'get-organizations-id-boards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.array(v.union([BoardSchema]))) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.picklist(['all', 'open', 'closed', 'members', 'organization', 'public']),
          'all',
        ),
        fields: v.optional(BoardFieldsSchema, 'all'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/exports',
    describeRoute({
      tags: [],
      summary: "Retrieve Organization's Exports",
      description: 'Retrieve the exports that exist for the given organization',
      operationId: 'get-organizations-id-exports',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.array(ExportSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/exports',
    describeRoute({
      tags: [],
      summary: 'Create Export for Organizations',
      description: 'Kick off CSV export for an organization',
      operationId: 'post-organizations-id-exports',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ExportSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        attachments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/members',
    describeRoute({
      tags: [],
      summary: 'Get the Members of an Organization',
      description: 'List the members in a Workspace',
      operationId: 'get-organizations-id-members',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.array(v.union([MemberSchema]))) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members',
    describeRoute({
      tags: [],
      summary: "Update an Organization's Members",
      description: '',
      operationId: 'put-organizations-id-members',
      security: [{ OAuth2: ['write:organization:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        email: v.pipe(v.string(), v.email()),
        fullName: v.pipe(v.string(), v.minCodePoints(1)),
        type: v.optional(v.picklist(['admin', 'normal']), 'normal'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/memberships',
    describeRoute({
      tags: [],
      summary: 'Get Memberships of an Organization',
      description: 'List the memberships of a Workspace',
      operationId: 'get-organizations-id-memberships',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(v.array(v.union([MembershipsSchema]))) },
          },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.picklist(['all', 'active', 'admin', 'deactivated', 'me', 'normal']),
          'all',
        ),
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/memberships/:idMembership',
    describeRoute({
      tags: [],
      summary: 'Get a Membership of an Organization',
      description: 'Get a single Membership for an Organization',
      operationId: 'get-organizations-id-memberships-idmembership',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([MembershipsSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/pluginData',
    describeRoute({
      tags: [],
      summary: 'Get the pluginData Scoped to Organization',
      description: 'Get organization scoped pluginData on this Workspace',
      operationId: 'get-organizations-id-plugindata',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(v.array(v.union([PluginDataSchema]))) },
          },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/tags',
    describeRoute({
      tags: [],
      summary: 'Get Tags of an Organization',
      description: "List the organization's collections",
      operationId: 'get-organizations-id-tags',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.array(v.union([TagSchema]))) } },
        },
      },
    }),
    validator('param', v.object({ id: v.union([v.string(), TrelloIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/tags',
    describeRoute({
      tags: [],
      summary: 'Create a Tag in Organization',
      description: 'Create a Tag in an Organization',
      operationId: 'post-organizations-id-tags',
      security: [{ OAuth2: ['write:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([TagSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: v.union([v.string(), TrelloIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members/:idMember',
    describeRoute({
      tags: [],
      summary: 'Update a Member of an Organization',
      description: 'Add a member to a Workspace or update their member type.',
      operationId: 'put-organizations-id-members-idmember',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:membership:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([MemberSchema])) } },
        },
      },
    }),
    validator(
      'param',
      v.object({ id: TrelloIDSchema, idMember: v.union([v.string(), TrelloIDSchema]) }),
    ),
    validator('query', v.object({ type: v.picklist(['admin', 'normal']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/members/:idMember',
    describeRoute({
      tags: [],
      summary: 'Remove a Member from an Organization',
      description: 'Remove a member from a Workspace',
      operationId: 'delete-organizations-id-members',
      security: [{ OAuth2: ['write:organization:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      v.object({
        id: v.union([
          TrelloIDSchema,
          v.pipe(v.string(), v.description('Name of the organization')),
        ]),
        idMember: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members/:idMember/deactivated',
    describeRoute({
      tags: [],
      summary: 'Deactivate or reactivate a member of an Organization',
      description: 'Deactivate or reactivate a member of a Workspace',
      operationId: 'put-organizations-id-members-idmember-deactivated',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      v.object({ id: TrelloIDSchema, idMember: v.union([TrelloIDSchema, v.string()]) }),
    ),
    validator(
      'query',
      v.object({
        value: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/logo',
    describeRoute({
      tags: [],
      summary: 'Update logo for an Organization',
      description: 'Set the logo image for a Workspace',
      operationId: 'post-organizations-id-logo',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.union([OrganizationSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/logo',
    describeRoute({
      tags: [],
      summary: 'Delete Logo for Organization',
      description: 'Delete a the logo from a Workspace',
      operationId: 'delete-organizations-id-logo',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/members/:idMember/all',
    describeRoute({
      tags: [],
      summary: 'Remove a Member from an Organization and all Organization Boards',
      description: 'Remove a member from a Workspace and from all Workspace boards',
      operationId: 'organizations-id-members-idmember-all',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/prefs/associatedDomain',
    describeRoute({
      tags: [],
      summary: 'Remove the associated Google Apps domain from a Workspace',
      description: 'Remove the associated Google Apps domain from a Workspace',
      operationId: 'delete-organizations-id-prefs-associateddomain',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/prefs/orgInviteRestrict',
    describeRoute({
      tags: [],
      summary: 'Delete the email domain restriction on who can be invited to the Workspace',
      description: 'Remove the email domain restriction on who can be invited to the Workspace',
      operationId: 'delete-organizations-id-prefs-orginviterestrict',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/tags/:idTag',
    describeRoute({
      tags: [],
      summary: "Delete an Organization's Tag",
      description: "Delete an organization's tag",
      operationId: 'delete-organizations-id-tags-idtag',
      security: [{ OAuth2: ['write:organization:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: v.string(), idTag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/newBillableGuests/:idBoard',
    describeRoute({
      tags: [],
      summary: 'Get Organizations new billable guests',
      description: 'Used to check whether the given board has new billable guests on it.',
      operationId: 'get-organizations-id-newbillableguests-idboard',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
