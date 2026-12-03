import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'all'),
        members: v.optional(v.string(), 'none'),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
        member_filter: v.optional(v.string(), 'none'),
        member_sort: v.optional(v.string()),
        member_sortBy: v.optional(v.string(), 'none'),
        member_sortOrder: v.optional(v.string(), 'id'),
        member_startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        member_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        organizations: v.optional(v.string(), 'none'),
        organization_fields: v.optional(v.string(), 'none'),
        organization_paid_accounts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        organization_memberships: v.optional(v.string(), 'none'),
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
          content: { 'application/json': { schema: resolver(v.array(EnterpriseAuditLogSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(v.string(), 'fullName, userName') })),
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
              schema: resolver(v.partial(v.object({ signupUrl: v.string() }))),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        authenticate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        confirmationAccepted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        returnUrl: v.optional(v.nullable(v.pipe(v.string(), v.url())), null),
        tosAccepted: v.optional(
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
          content: { 'application/json': { schema: resolver(v.array(MembershipSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        licensed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        deactivated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        collaborator: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        managed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        admin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        activeSince: v.optional(v.string(), 'none'),
        inactiveSince: v.optional(v.string(), 'none'),
        search: v.optional(v.string(), 'none'),
        cursor: v.optional(v.string(), 'none'),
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
          content: { 'application/json': { schema: resolver(v.array(MemberSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
        filter: v.optional(v.nullable(v.string())),
        sort: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        sortOrder: v.optional(
          v.nullable(v.picklist(['ascending', 'descending', 'asc', 'desc'])),
          null,
        ),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(9999),
          ),
        ),
        count: v.optional(v.string(), 'none'),
        organization_fields: v.optional(v.string(), 'displayName'),
        board_fields: v.optional(v.string(), 'name'),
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
    validator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
        organization_fields: v.optional(v.string(), 'displayName'),
        board_fields: v.optional(v.string(), 'name'),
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
    validator('param', v.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema })),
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
              schema: resolver(v.array(v.union([TransferrableOrganizationSchema]))),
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
      v.object({
        id: TrelloIDSchema,
        idOrganizations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.partial(
                v.object({
                  id: TrelloIDSchema,
                  name: v.string(),
                  displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
                  dateLastActivity: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
                  ),
                  prefs: v.partial(
                    v.object({
                      boardVisibilityRestrict: v.object({}),
                      boardDeleteRestrict: v.object({}),
                      attachmentRestrictions: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.picklist([
                            'computer',
                            'trello',
                            'google-drive',
                            'box',
                            'onedrive',
                            'link',
                          ]),
                        ),
                      ),
                      permissionLevel: v.pipe(
                        v.picklist(['org', 'private', 'public', 'enterprise', 'domain']),
                        v.metadata({ examples: ['private'] }),
                      ),
                    }),
                  ),
                  idEnterprise: TrelloIDSchema,
                  offering: v.pipe(v.string(), v.metadata({ examples: ['trello.enterprise'] })),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.metadata({ examples: ['https://trello.com/w/<name>'] }),
                  ),
                  idBoards: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  memberships: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  premiumFeatures: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                }),
              ),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        idOrganizations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.partial(
                v.object({
                  id: TrelloIDSchema,
                  name: v.string(),
                  displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
                  dateLastActivity: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
                  ),
                  prefs: v.partial(
                    v.object({
                      boardVisibilityRestrict: v.object({}),
                      boardDeleteRestrict: v.object({}),
                      attachmentRestrictions: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.picklist([
                            'computer',
                            'trello',
                            'google-drive',
                            'box',
                            'onedrive',
                            'link',
                          ]),
                        ),
                      ),
                      permissionLevel: v.pipe(
                        v.picklist(['org', 'private', 'public', 'enterprise', 'domain']),
                        v.metadata({ examples: ['private'] }),
                      ),
                    }),
                  ),
                  idEnterprise: TrelloIDSchema,
                  offering: v.pipe(v.string(), v.metadata({ examples: ['trello.enterprise'] })),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.metadata({ examples: ['https://trello.com/w/<name>'] }),
                  ),
                  idBoards: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  memberships: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  premiumFeatures: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                }),
              ),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          name: v.string(),
          activeSince: v.string(),
          inactiveSince: v.string(),
        }),
      ),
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
            'application/json': { schema: resolver(v.array(PendingOrganizationsSchema)) },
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.partial(v.object({ activeSince: v.string(), inactiveSince: v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ expiration: v.optional(v.string(), 'none') })),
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
          content: { 'application/json': { schema: resolver(v.array(OrganizationSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        fields: v.optional(OrganizationFieldsSchema, 'all'),
        filter: v.optional(v.string(), 'all'),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 9999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(9999),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(100),
          ),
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
          content: {
            'application/json': { schema: resolver(v.array(v.union([OrganizationSchema]))) },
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ idOrganization: v.string() })),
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
    validator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        value: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        fields: v.optional(MemberFieldsSchema, 'avatarHash, fullName, initials, username'),
        organization_fields: v.optional(OrganizationFieldsSchema, 'displayName'),
        board_fields: v.optional(BoardFieldsSchema, 'name'),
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
    validator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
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
      v.object({
        id: TrelloIDSchema,
        idOrganizations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.partial(
                v.object({
                  id: TrelloIDSchema,
                  name: v.string(),
                  displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
                  dateLastActivity: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
                  ),
                  prefs: v.partial(
                    v.object({
                      boardVisibilityRestrict: v.object({}),
                      boardDeleteRestrict: v.object({}),
                      attachmentRestrictions: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.picklist([
                            'computer',
                            'trello',
                            'google-drive',
                            'box',
                            'onedrive',
                            'link',
                          ]),
                        ),
                      ),
                      permissionLevel: v.pipe(
                        v.picklist(['org', 'private', 'public', 'enterprise', 'domain']),
                        v.metadata({ examples: ['private'] }),
                      ),
                    }),
                  ),
                  idEnterprise: TrelloIDSchema,
                  offering: v.pipe(v.string(), v.metadata({ examples: ['trello.enterprise'] })),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.metadata({ examples: ['https://trello.com/w/<name>'] }),
                  ),
                  idBoards: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  memberships: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  premiumFeatures: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                }),
              ),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
