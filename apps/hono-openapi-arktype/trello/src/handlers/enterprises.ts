import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BoardFieldsSchema,
  ClaimableOrganizationsSchema,
  EnterpriseSchema,
  EnterpriseAdminSchema,
  EnterpriseAuditLogSchema,
  TrelloIDSchema,
  MemberFieldsSchema,
  MembershipSchema,
  MemberSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PendingOrganizationsSchema,
  TransferrableOrganizationSchema,
  ErrorSchema,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const enterprisesHandler = new Hono()
  .get(
    '/enterprises/:id',
    describeRoute({
      tags: [],
      summary: 'Get an Enterprise',
      description: 'Get an enterprise by its ID.',
      operationId: 'get-enterprises-id',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(EnterpriseSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'member_filter?': 'string',
        'member_sort?': 'string',
        'member_sortBy?': 'string',
        'member_sortOrder?': 'string',
        'member_startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'member_count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'organizations?': 'string',
        'organization_fields?': 'string',
        'organization_paid_accounts?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'organization_memberships?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/auditlog',
    describeRoute({
      tags: [],
      summary: 'Get auditlog data for an Enterprise',
      description:
        "Returns an array of Actions related to the Enterprise object. Used for populating data sent to Google Sheets from an Enterprise's audit log page: https://trello.com/e/{enterprise_name}/admin/auditlog. An Enterprise admin token is required for this route. \n\n NOTE: For enterprises that have opted in to user management via AdminHub, the auditlog will will contain actions taken in AdminHub, but may not contain the source for those actions.",
      operationId: 'get-enterprises-id-auditlog',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(type(EnterpriseAuditLogSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/admins',
    describeRoute({
      tags: [],
      summary: 'Get Enterprise admin Members',
      description: "Get an enterprise's admin members.",
      operationId: 'get-enterprises-id-admins',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(EnterpriseAdminSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/signupUrl',
    describeRoute({
      tags: [],
      summary: 'Get signupUrl for Enterprise',
      description: 'Get the signup URL for an enterprise.',
      operationId: 'get-enterprises-id-signupurl',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type({ 'signupUrl?': 'string' })) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'authenticate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'confirmationAccepted?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'returnUrl?': 'string.url | null',
        'tosAccepted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members/query',
    describeRoute({
      tags: [],
      summary: 'Get Users of an Enterprise',
      description:
        "Get an enterprise's users. You can choose to retrieve licensed members, board guests, etc. The response is paginated and will return 100 users at a time.",
      operationId: 'get-users-id',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(MembershipSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'licensed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deactivated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'collaborator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'managed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'activeSince?': 'string',
        'inactiveSince?': 'string',
        'search?': 'string',
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members',
    describeRoute({
      tags: [],
      summary: 'Get Members of Enterprise',
      description: 'Get the members of an enterprise.',
      operationId: 'get-enterprises-id-members',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(MemberSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'fields?': 'string',
        'filter?': 'string | null',
        'sort?': 'string',
        'sortBy?': 'string',
        'sortOrder?': "'ascending' | 'descending' | 'asc' | 'desc' | null",
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
          ),
        'count?': 'string',
        'organization_fields?': 'string',
        'board_fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members/:idMember',
    describeRoute({
      tags: [],
      summary: 'Get a Member of Enterprise',
      description: 'Get a specific member of an enterprise by ID.',
      operationId: 'get-enterprises-id-members-idmember',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(MemberSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    validator(
      'query',
      type({ 'fields?': 'string', 'organization_fields?': 'string', 'board_fields?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/transferrable/organization/:idOrganization',
    describeRoute({
      tags: [],
      summary: 'Get whether an organization can be transferred to an enterprise.',
      description: 'Get whether an organization can be transferred to an enterprise.',
      operationId: 'get-enterprises-id-transferrable-organization-idOrganization',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TransferrableOrganizationSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema, idOrganization: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/transferrable/bulk/:idOrganizations',
    describeRoute({
      tags: [],
      summary: 'Get a bulk list of organizations that can be transferred to an enterprise.',
      description:
        'Get a list of organizations that can be transferred to an enterprise when given a bulk list of organizations.',
      operationId: 'get-enterprises-id-transferrable-bulk-idOrganizations',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(type(TransferrableOrganizationSchema).array()) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: TrelloIDSchema,
        idOrganizations: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type({
                  'id?': TrelloIDSchema,
                  'name?': 'string',
                  'displayName?': 'string',
                  'dateLastActivity?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                  'prefs?': type({
                    'boardVisibilityRestrict?': type({}),
                    'boardDeleteRestrict?': type({}),
                    'attachmentRestrictions?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        "'computer' | 'trello' | 'google-drive' | 'box' | 'onedrive' | 'link'",
                      ).array(),
                    ),
                    'permissionLevel?': "'org' | 'private' | 'public' | 'enterprise' | 'domain'",
                  }),
                  'idEnterprise?': TrelloIDSchema,
                  'offering?': 'string',
                  'url?': 'string.url',
                  'idBoards?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(TrelloIDSchema).array(),
                  ),
                  'memberships?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(TrelloIDSchema).array(),
                  ),
                  'premiumFeatures?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                }),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/$:id/enterpriseJoinRequest/bulk',
    describeRoute({
      tags: [],
      summary:
        'Decline enterpriseJoinRequests from one organization or a bulk list of organizations.',
      description:
        'Decline enterpriseJoinRequests from one organization or bulk amount of organizations',
      operationId: 'put-enterprises-id-enterpriseJoinRequest-bulk',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': { description: 'Success' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        idOrganizations: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type({
                  'id?': TrelloIDSchema,
                  'name?': 'string',
                  'displayName?': 'string',
                  'dateLastActivity?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                  'prefs?': type({
                    'boardVisibilityRestrict?': type({}),
                    'boardDeleteRestrict?': type({}),
                    'attachmentRestrictions?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        "'computer' | 'trello' | 'google-drive' | 'box' | 'onedrive' | 'link'",
                      ).array(),
                    ),
                    'permissionLevel?': "'org' | 'private' | 'public' | 'enterprise' | 'domain'",
                  }),
                  'idEnterprise?': TrelloIDSchema,
                  'offering?': 'string',
                  'url?': 'string.url',
                  'idBoards?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(TrelloIDSchema).array(),
                  ),
                  'memberships?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(TrelloIDSchema).array(),
                  ),
                  'premiumFeatures?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                }),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/claimableOrganizations',
    describeRoute({
      tags: [],
      summary: 'Get ClaimableOrganizations of an Enterprise',
      description:
        'Get the Workspaces that are claimable by the enterprise by ID. Can optionally query for workspaces based on activeness/ inactiveness.',
      operationId: 'get-enterprises-id-claimableOrganizations',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ClaimableOrganizationsSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected erorr',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'name?': 'string',
        'activeSince?': 'string',
        'inactiveSince?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/pendingOrganizations',
    describeRoute({
      tags: [],
      summary: 'Get PendingOrganizations of an Enterprise',
      description: 'Get the Workspaces that are pending for the enterprise by ID.',
      operationId: 'get-enterprises-id-pendingOrganizations',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(type(PendingOrganizationsSchema).array()) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected erorr',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'activeSince?': 'string', 'inactiveSince?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprises/:id/tokens',
    describeRoute({
      tags: [],
      summary: 'Create an auth Token for an Enterprise.',
      description: 'Create an auth Token for an Enterprise.',
      operationId: 'post-enterprises-id-tokens',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'expiration?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/organizations',
    describeRoute({
      tags: [],
      summary: 'Get Organizations of an Enterprise',
      description: 'Get the organizations of an enterprise.',
      operationId: 'get-enterprises-id-organizations',
      security: [{ OAuth2: ['read:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(OrganizationSchema).array()) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'fields?': OrganizationFieldsSchema,
        'filter?': 'string',
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 9999',
          ),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/organizations',
    describeRoute({
      tags: [],
      summary: 'Transfer an Organization to an Enterprise.',
      description:
        'Transfer an organization to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in the organization being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
      operationId: 'put-enterprises-id-organizations',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(OrganizationSchema).array()) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ idOrganization: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/members/:idMember/licensed',
    describeRoute({
      summary: "Update a Member's licensed status",
      description:
        "This endpoint is used to update whether the provided Member should use one of the Enterprise's available licenses or not. Revoking a license will deactivate a Member of an Enterprise. \n\n NOTE: Revoking of licenses is not possible for enterprises that have opted in to user management via AdminHub.",
      operationId: 'put-enterprises-id-members-idmember-licensed',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(MemberSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
  .put(
    '/enterprises/:id/members/:idMember/deactivated',
    describeRoute({
      tags: [],
      summary: 'Deactivate a Member of an Enterprise.',
      description:
        'Deactivate a Member of an Enterprise.\n\n NOTE: Deactivation is not possible for enterprises that have opted in to user management via AdminHub.',
      operationId: 'enterprises-id-members-idMember-deactivated',
      security: [{ OAuth2: ['write:enterprise:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    validator(
      'query',
      type({
        value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': MemberFieldsSchema,
        'organization_fields?': OrganizationFieldsSchema,
        'board_fields?': BoardFieldsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/admins/:idMember',
    describeRoute({
      tags: [],
      summary: 'Update Member to be admin of Enterprise',
      description:
        'Make Member an admin of Enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
      operationId: 'put-enterprises-id-admins-idmember',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprises/:id/admins/:idMember',
    describeRoute({
      tags: [],
      summary: 'Remove a Member as admin from Enterprise.',
      description:
        'Remove a member as admin from an enterprise.\n\n NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.',
      operationId: 'enterprises-id-organizations-idmember',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprises/:id/organizations/:idOrg',
    describeRoute({
      tags: [],
      summary: 'Delete an Organization from an Enterprise.',
      description: 'Remove an organization from an enterprise.',
      operationId: 'delete-enterprises-id-organizations-idorg',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/organizations/bulk/:idOrganizations',
    describeRoute({
      tags: [],
      summary: 'Bulk accept a set of organizations to an Enterprise.',
      description:
        'Accept an array of organizations to an enterprise.\n\n NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in organizations being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not indicate successful addition to the enterprise.',
      operationId: 'get-enterprises-id-organizations-bulk-idOrganizations',
      deprecated: false,
      responses: {
        '200': { description: 'Success' },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: TrelloIDSchema,
        idOrganizations: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type({
                  'id?': TrelloIDSchema,
                  'name?': 'string',
                  'displayName?': 'string',
                  'dateLastActivity?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                  'prefs?': type({
                    'boardVisibilityRestrict?': type({}),
                    'boardDeleteRestrict?': type({}),
                    'attachmentRestrictions?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        "'computer' | 'trello' | 'google-drive' | 'box' | 'onedrive' | 'link'",
                      ).array(),
                    ),
                    'permissionLevel?': "'org' | 'private' | 'public' | 'enterprise' | 'domain'",
                  }),
                  'idEnterprise?': TrelloIDSchema,
                  'offering?': 'string',
                  'url?': 'string.url',
                  'idBoards?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(TrelloIDSchema).array(),
                  ),
                  'memberships?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(TrelloIDSchema).array(),
                  ),
                  'premiumFeatures?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                }),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
