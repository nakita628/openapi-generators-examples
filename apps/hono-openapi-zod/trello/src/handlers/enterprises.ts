import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        members: z.string().default('none').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials, username')
          .exactOptional(),
        member_filter: z.string().default('none').exactOptional(),
        member_sort: z.string().exactOptional(),
        member_sortBy: z.string().default('none').exactOptional(),
        member_sortOrder: z.string().default('id').exactOptional(),
        member_startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        member_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        organizations: z.string().default('none').exactOptional(),
        organization_fields: z.string().default('none').exactOptional(),
        organization_paid_accounts: z.stringbool().default(false).exactOptional(),
        organization_memberships: z.string().default('none').exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(EnterpriseAuditLogSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({ fields: z.string().default('fullName, userName').exactOptional() }),
    ),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ signupUrl: z.string().exactOptional() })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        authenticate: z.stringbool().default(false).exactOptional(),
        confirmationAccepted: z.stringbool().default(false).exactOptional(),
        returnUrl: z.url().nullable().default(null).exactOptional(),
        tosAccepted: z.stringbool().default(false).exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(MembershipSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        licensed: z.stringbool().default(false).exactOptional(),
        deactivated: z.stringbool().default(false).exactOptional(),
        collaborator: z.stringbool().default(false).exactOptional(),
        managed: z.stringbool().exactOptional(),
        admin: z.stringbool().default(false).exactOptional(),
        activeSince: z.string().default('none').exactOptional(),
        inactiveSince: z.string().default('none').exactOptional(),
        search: z.string().default('none').exactOptional(),
        cursor: z.string().default('none').exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(MemberSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
        filter: z.string().nullable().exactOptional(),
        sort: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortOrder: z
          .enum(['ascending', 'descending', 'asc', 'desc'])
          .nullable()
          .default(null)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(9999),
          )
          .exactOptional(),
        count: z.string().default('none').exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
      }),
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
    validator('param', z.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema })),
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
            'application/json': {
              schema: resolver(z.array(z.union([TransferrableOrganizationSchema]))),
            },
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
      z.object({
        id: TrelloIDSchema,
        idOrganizations: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.object({
                id: TrelloIDSchema.exactOptional(),
                name: z.string().exactOptional(),
                displayName: z
                  .string()
                  .meta({ examples: ['Organization Name'] })
                  .exactOptional(),
                dateLastActivity: z.iso
                  .date()
                  .meta({ examples: ['2018-10-17T19:10:14.808Z'] })
                  .exactOptional(),
                prefs: z
                  .object({
                    boardVisibilityRestrict: z.object({}).exactOptional(),
                    boardDeleteRestrict: z.object({}).exactOptional(),
                    attachmentRestrictions: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.enum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                        ),
                      )
                      .exactOptional(),
                    permissionLevel: z
                      .enum(['org', 'private', 'public', 'enterprise', 'domain'])
                      .meta({ examples: ['private'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                idEnterprise: TrelloIDSchema.exactOptional(),
                offering: z
                  .string()
                  .meta({ examples: ['trello.enterprise'] })
                  .exactOptional(),
                url: z
                  .url()
                  .meta({ examples: ['https://trello.com/w/<name>'] })
                  .exactOptional(),
                idBoards: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                memberships: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                premiumFeatures: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
              }),
            ]),
          ),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        idOrganizations: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.object({
                id: TrelloIDSchema.exactOptional(),
                name: z.string().exactOptional(),
                displayName: z
                  .string()
                  .meta({ examples: ['Organization Name'] })
                  .exactOptional(),
                dateLastActivity: z.iso
                  .date()
                  .meta({ examples: ['2018-10-17T19:10:14.808Z'] })
                  .exactOptional(),
                prefs: z
                  .object({
                    boardVisibilityRestrict: z.object({}).exactOptional(),
                    boardDeleteRestrict: z.object({}).exactOptional(),
                    attachmentRestrictions: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.enum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                        ),
                      )
                      .exactOptional(),
                    permissionLevel: z
                      .enum(['org', 'private', 'public', 'enterprise', 'domain'])
                      .meta({ examples: ['private'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                idEnterprise: TrelloIDSchema.exactOptional(),
                offering: z
                  .string()
                  .meta({ examples: ['trello.enterprise'] })
                  .exactOptional(),
                url: z
                  .url()
                  .meta({ examples: ['https://trello.com/w/<name>'] })
                  .exactOptional(),
                idBoards: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                memberships: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                premiumFeatures: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
              }),
            ]),
          ),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        activeSince: z.string().exactOptional(),
        inactiveSince: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.array(PendingOrganizationsSchema)) },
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        activeSince: z.string().exactOptional(),
        inactiveSince: z.string().exactOptional(),
      }),
    ),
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ expiration: z.string().default('none').exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.array(OrganizationSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
        filter: z.string().default('all').exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(9999),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(100),
          )
          .exactOptional(),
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
          content: {
            'application/json': { schema: resolver(z.array(z.union([OrganizationSchema]))) },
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ idOrganization: z.string() })),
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
    validator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    validator('query', z.object({ value: z.stringbool() })),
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
    validator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        value: z.stringbool(),
        fields: MemberFieldsSchema.default(
          'avatarHash, fullName, initials, username',
        ).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
        board_fields: BoardFieldsSchema.default('name').exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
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
      z.object({
        id: TrelloIDSchema,
        idOrganizations: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.object({
                id: TrelloIDSchema.exactOptional(),
                name: z.string().exactOptional(),
                displayName: z
                  .string()
                  .meta({ examples: ['Organization Name'] })
                  .exactOptional(),
                dateLastActivity: z.iso
                  .date()
                  .meta({ examples: ['2018-10-17T19:10:14.808Z'] })
                  .exactOptional(),
                prefs: z
                  .object({
                    boardVisibilityRestrict: z.object({}).exactOptional(),
                    boardDeleteRestrict: z.object({}).exactOptional(),
                    attachmentRestrictions: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.enum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                        ),
                      )
                      .exactOptional(),
                    permissionLevel: z
                      .enum(['org', 'private', 'public', 'enterprise', 'domain'])
                      .meta({ examples: ['private'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                idEnterprise: TrelloIDSchema.exactOptional(),
                offering: z
                  .string()
                  .meta({ examples: ['trello.enterprise'] })
                  .exactOptional(),
                url: z
                  .url()
                  .meta({ examples: ['https://trello.com/w/<name>'] })
                  .exactOptional(),
                idBoards: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                memberships: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                premiumFeatures: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
              }),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
