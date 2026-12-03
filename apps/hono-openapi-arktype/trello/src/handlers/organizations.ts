import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        displayName: 'string',
        'desc?': 'string',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        'website?': 'string.url',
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
    validator('param', type({ id: TrelloIDSchema })),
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
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'name?': 'string',
        'displayName?': 'string',
        'desc?': 'string',
        'website?': 'string',
        'prefs/associatedDomain?': 'string',
        'prefs/externalMembersDisabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'prefs/googleAppsVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'prefs/boardVisibilityRestrict/org?': 'string',
        'prefs/boardVisibilityRestrict/private?': 'string',
        'prefs/boardVisibilityRestrict/public?': 'string',
        'prefs/orgInviteRestrict?': 'string',
        'prefs/permissionLevel?': 'string',
      }),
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
    validator('param', type({ id: TrelloIDSchema })),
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
    validator('param', type({ id: TrelloIDSchema, field: OrganizationFieldsSchema })),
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
          content: { 'application/json': { schema: resolver(type(ActionSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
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
          content: { 'application/json': { schema: resolver(type(BoardSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'filter?': "'all' | 'open' | 'closed' | 'members' | 'organization' | 'public'",
        'fields?': BoardFieldsSchema,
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
          content: { 'application/json': { schema: resolver(type(ExportSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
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
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
          content: { 'application/json': { schema: resolver(type(MemberSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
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
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        email: 'string.email',
        fullName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'type?': "'admin' | 'normal'",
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
          content: { 'application/json': { schema: resolver(type(MembershipsSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'filter?': "'all' | 'active' | 'admin' | 'deactivated' | 'me' | 'normal'",
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
          content: { 'application/json': { schema: resolver(MembershipsSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    validator(
      'query',
      type({
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
          content: { 'application/json': { schema: resolver(type(PluginDataSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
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
          content: { 'application/json': { schema: resolver(type(TagSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: type('string').or(TrelloIDSchema) })),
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
          content: { 'application/json': { schema: resolver(TagSchema) } },
        },
      },
    }),
    validator('param', type({ id: type('string').or(TrelloIDSchema) })),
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
          content: { 'application/json': { schema: resolver(MemberSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema, idMember: type('string').or(TrelloIDSchema) })),
    validator('query', type({ type: "'admin' | 'normal'" })),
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
      type({
        id: type(TrelloIDSchema).or(type('string').describe('Name of the organization')),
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
    validator('param', type({ id: TrelloIDSchema, idMember: type(TrelloIDSchema).or('string') })),
    validator(
      'query',
      type({
        value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'file?': 'File' })),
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
    validator('param', type({ id: TrelloIDSchema })),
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
    validator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
    validator('param', type({ id: TrelloIDSchema })),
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
    validator('param', type({ id: TrelloIDSchema })),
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
    validator('param', type({ id: 'string', idTag: 'string' })),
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
    validator('param', type({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
