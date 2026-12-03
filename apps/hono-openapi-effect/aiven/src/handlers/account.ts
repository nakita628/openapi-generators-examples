import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccountAttachPaymentMethodResponseSchema,
  AccountAuthenticationMethodCreateRequestBodySchema,
  AccountAuthenticationMethodCreateResponseSchema,
  AccountAuthenticationMethodDeleteResponseSchema,
  AccountAuthenticationMethodGetResponseSchema,
  AccountAuthenticationMethodUpdateRequestBodySchema,
  AccountAuthenticationMethodUpdateResponseSchema,
  AccountAuthenticationMethodsListResponseSchema,
  AccountBillingGroupListResponseSchema,
  AccountCreateRequestBodySchema,
  AccountCreateResponseSchema,
  AccountDeleteResponseSchema,
  AccountEventListResponseSchema,
  AccountGetResponseSchema,
  AccountListResponseSchema,
  AccountMoveRequestBodySchema,
  AccountMoveResponseSchema,
  AccountPaymentMethodDeleteResponseSchema,
  AccountPaymentMethodsListResponseSchema,
  AccountProjectsListResponseSchema,
  AccountProjectsTeamsListResponseSchema,
  AccountTeamCreateResponseSchema,
  AccountTeamDeleteResponseSchema,
  AccountTeamGetResponseSchema,
  AccountTeamInvitesListResponseSchema,
  AccountTeamListResponseSchema,
  AccountTeamMemberCancelInviteResponseSchema,
  AccountTeamMemberVerifyInviteResponseSchema,
  AccountTeamMembersDeleteResponseSchema,
  AccountTeamMembersInviteResponseSchema,
  AccountTeamMembersListResponseSchema,
  AccountTeamProjectAssociateRequestBodySchema,
  AccountTeamProjectAssociateResponseSchema,
  AccountTeamProjectAssociationUpdateRequestBodySchema,
  AccountTeamProjectAssociationUpdateResponseSchema,
  AccountTeamProjectDisassociateResponseSchema,
  AccountTeamProjectListResponseSchema,
  AccountTeamUpdateRequestBodySchema,
  AccountTeamUpdateResponseSchema,
  AccountUpdateRequestBodySchema,
  AccountUpdateResponseSchema,
  AccountUserProjectsListResponseSchema,
  AccountUserTeamsListResponseSchema,
  AccountUsersSearchRequestBodySchema,
  AccountUsersSearchResponseSchema,
  MySQLAccountQueryOptimizeRequestBodySchema,
  MySQLAccountQueryOptimizeResponseSchema,
  PGAccountQueryOptimizeRequestBodySchema,
  PGAccountQueryOptimizeResponseSchema,
} from '../components'

export const accountHandler = new Hono()
  .get(
    '/account/:account_id/payment_methods',
    describeRoute({
      summary: 'List credit cards attached as a payment method to the account',
      tags: ['Account'],
      operationId: 'AccountPaymentMethodsList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/account/{account_id}/payment_methods is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-07-17.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountPaymentMethodsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'payments:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/payment_methods',
    describeRoute({
      summary: 'Attach payment method for account',
      tags: ['Account'],
      operationId: 'AccountAttachPaymentMethod',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/account/{account_id}/payment_methods is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-cards instead. It will be removed on 2026-07-17.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountAttachPaymentMethodResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'payments:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/authentication',
    describeRoute({
      summary: 'List authentication methods',
      tags: ['Account'],
      operationId: 'AccountAuthenticationMethodsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountAuthenticationMethodsListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'authentication:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/authentication',
    describeRoute({
      summary: 'Create a new authentication method',
      tags: ['Account'],
      operationId: 'AccountAuthenticationMethodCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountAuthenticationMethodCreateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(AccountAuthenticationMethodCreateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/authentication/:account_authentication_method_id',
    describeRoute({
      summary: 'Get details of a single authentication method',
      tags: ['Account'],
      operationId: 'AccountAuthenticationMethodGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountAuthenticationMethodGetResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'authentication:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_authentication_method_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/authentication/:account_authentication_method_id',
    describeRoute({
      summary: 'Update authentication method',
      tags: ['Account'],
      operationId: 'AccountAuthenticationMethodUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountAuthenticationMethodUpdateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_authentication_method_id: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(AccountAuthenticationMethodUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/authentication/:account_authentication_method_id',
    describeRoute({
      summary: 'Delete authentication method',
      tags: ['Account'],
      operationId: 'AccountAuthenticationMethodDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountAuthenticationMethodDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'authentication:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          account_authentication_method_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/billing-group',
    describeRoute({
      summary: 'List account billing groups',
      tags: ['Account'],
      operationId: 'AccountBillingGroupList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/account/{account_id}/billing-group is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/billing-groups instead. It will be removed on 2026-09-22.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountBillingGroupListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'billing:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account',
    describeRoute({
      summary: 'List accounts you have access to',
      tags: ['Account'],
      operationId: 'AccountList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account',
    describeRoute({
      summary: 'Create a new account',
      tags: ['Account'],
      operationId: 'AccountCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountCreateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal(
                              'marketplace_subscription_already_linked_to_organization',
                            ).annotate({
                              description:
                                'marketplace_subscription_already_linked_to_organization: Marketplace subscription is already linked to an organization.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Operation not allowed',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('account_unit_cannot_create_for_personal_tier').annotate(
                              {
                                description:
                                  'account_unit_cannot_create_for_personal_tier: You cannot create organizational units in a Personal organization. Consider upgrading to a Business organization.',
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(AccountCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id',
    describeRoute({
      summary: 'Get account details',
      tags: ['Account'],
      operationId: 'AccountGet',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id',
    describeRoute({
      summary: 'Update existing account',
      tags: ['Account'],
      operationId: 'AccountUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AccountUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id',
    describeRoute({
      summary: 'Delete empty account',
      tags: ['Account'],
      operationId: 'AccountDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/events',
    describeRoute({
      summary: 'List account events',
      tags: ['Account'],
      operationId: 'AccountEventList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountEventListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/parent_account',
    describeRoute({
      summary: 'Move an existing organization unit',
      tags: ['Account'],
      operationId: 'AccountMove',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountMoveResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AccountMoveRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/payment_method/:card_id',
    describeRoute({
      summary: 'Delete credit card attached to the account as a payment method',
      tags: ['Account'],
      operationId: 'AccountPaymentMethodDelete',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/account/{account_id}/payment_method/{card_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/payment-method/credit-card/{payment_method_id} instead. It will be removed on 2026-07-17.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountPaymentMethodDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'payments:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, card_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/projects',
    describeRoute({
      summary: 'List projects belonging to account',
      tags: ['Account'],
      operationId: 'AccountProjectsList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/account/{account_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/projects instead. It will be removed on 2027-01-31.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountProjectsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/project/:project_name/teams',
    describeRoute({
      summary: 'List account teams associated to a project',
      tags: ['Account'],
      operationId: 'AccountProjectsTeamsList',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/project/{project_name}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountProjectsTeamsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, project_name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/teams',
    describeRoute({
      summary: 'List teams belonging to an account',
      tags: ['Account'],
      operationId: 'AccountTeamList',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTeamListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/teams',
    describeRoute({
      summary: 'Create a new team',
      tags: ['Account'],
      operationId: 'AccountTeamCreate',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-03-11.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTeamCreateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('team_names_must_be_unique').annotate({
                              description:
                                'team_names_must_be_unique: Team with the same name already exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Operation not allowed',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'feature_not_enabled',
                              'team_limit_exceeded',
                            ]).annotate({
                              description:
                                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. team_limit_exceeded: Maximum number of teams reached, please contact support to increase the limit',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('account_not_found').annotate({
                              description: 'account_not_found: No such account exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id',
    describeRoute({
      summary: 'Get details for a single team',
      tags: ['Account'],
      operationId: 'AccountTeamGet',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTeamGetResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/team/:team_id',
    describeRoute({
      summary: 'Update team details',
      tags: ['Account'],
      operationId: 'AccountTeamUpdate',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTeamUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountTeamUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id',
    describeRoute({
      summary: 'Delete a team',
      tags: ['Account'],
      operationId: 'AccountTeamDelete',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTeamDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/invites',
    describeRoute({
      summary: 'List pending invites',
      tags: ['Account'],
      operationId: 'AccountTeamInvitesList',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/invites is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-05-21.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTeamInvitesListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/invites/:user_email',
    describeRoute({
      summary: 'Cancel pending user invite',
      tags: ['Account'],
      operationId: 'AccountTeamMemberCancelInvite',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/invites/{user_email} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/{user_email} instead. It will be removed on 2026-05-21.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountTeamMemberCancelInviteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          user_email: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/invite/:invite_verification_code',
    describeRoute({
      summary: 'Confirm account team invite',
      tags: ['Account'],
      operationId: 'AccountTeamMemberVerifyInvite',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/account/{account_id}/invite/{invite_verification_code} is deprecated and will be removed on 2026-03-23.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountTeamMemberVerifyInviteResponseSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, invite_verification_code: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/member/:user_id',
    describeRoute({
      summary: 'Remove a member from the team',
      tags: ['Account'],
      operationId: 'AccountTeamMembersDelete',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/member/{user_id} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id}/members instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTeamMembersDeleteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/members',
    describeRoute({
      summary: 'List members of a single team',
      tags: ['Account'],
      operationId: 'AccountTeamMembersList',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/members is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id}/members instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTeamMembersListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/team/:team_id/members',
    describeRoute({
      summary: 'Invite a new member to join the team',
      tags: ['Account'],
      operationId: 'AccountTeamMembersInvite',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/members is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user-groups/{user_group_id} instead. It will be removed on 2026-03-23.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTeamMembersInviteResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/:account_id/team/:team_id/project/:project',
    describeRoute({
      summary: 'Update team-project association',
      tags: ['Account'],
      operationId: 'AccountTeamProjectAssociationUpdate',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountTeamProjectAssociationUpdateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          project: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(AccountTeamProjectAssociationUpdateRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/team/:team_id/project/:project',
    describeRoute({
      summary: 'Associate team to a project',
      tags: ['Account'],
      operationId: 'AccountTeamProjectAssociate',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-03-23.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountTeamProjectAssociateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          project: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountTeamProjectAssociateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/:account_id/team/:team_id/project/:project',
    describeRoute({
      summary: 'Disassociate team from a project',
      tags: ['Account'],
      operationId: 'AccountTeamProjectDisassociate',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/project/{project} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(AccountTeamProjectDisassociateResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:write', 'projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          team_id: Schema.String,
          project: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/team/:team_id/projects',
    describeRoute({
      summary: 'List projects associated to a team',
      tags: ['Account'],
      operationId: 'AccountTeamProjectList',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/team/{team_id}/projects is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/permissions/project/{project_id} instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTeamProjectListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, team_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/user/:user_id/projects',
    describeRoute({
      summary: 'List projects associated with this account that user has access to',
      tags: ['Account'],
      operationId: 'AccountUserProjectsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountUserProjectsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read', 'projects:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/:account_id/user/:user_id/teams',
    describeRoute({
      summary: 'List all teams for user',
      tags: ['Account'],
      operationId: 'AccountUserTeamsList',
      description:
        '<p>Teams have been replaced by groups. To make the transition to groups smoother, migrate your teams to groups. Members of the Account Owners team are automatically made super admin. You can change their access level by revoking super admin privileges, or by granting other roles and permissions.</p><p>The API endpoint /v1/account/{account_id}/user/{user_id}/teams is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user/{member_user_id}/user-groups instead. It will be removed on 2026-06-15.</p>',
      deprecated: true,
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountUserTeamsListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.String, user_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/users/search',
    describeRoute({
      summary: 'List/search users who are members of any team on this account',
      tags: ['Account'],
      operationId: 'AccountUsersSearch',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/account/{account_id}/users/search is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/user instead. It will be removed on 2026-10-03.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountUsersSearchResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AccountUsersSearchRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/mysql/query/optimize',
    describeRoute({
      summary: 'Get optimization recommendations for a query',
      tags: ['Service:_MySQL'],
      operationId: 'MySQLAccountQueryOptimize',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MySQLAccountQueryOptimizeResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'optimization_failed',
                              'unable_to_parse_query',
                            ]).annotate({
                              description:
                                'optimization_failed: The service was unable to optimize the SQL query. unable_to_parse_query: The service could not parse the query due to syntax errors or unsupported expressions',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('account_not_found').annotate({
                              description: 'account_not_found: No such account exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MySQLAccountQueryOptimizeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/:account_id/pg/query/optimize',
    describeRoute({
      summary: 'Get query optimization recommendations for a query',
      tags: ['Service:_PostgreSQL'],
      operationId: 'PGAccountQueryOptimize',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PGAccountQueryOptimizeResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literals([
                              'optimization_failed',
                              'unable_to_parse_query',
                            ]).annotate({
                              description:
                                'optimization_failed: The service was unable to optimize the SQL query. unable_to_parse_query: The service could not parse the query due to syntax errors or unsupported expressions',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('account_not_found').annotate({
                              description: 'account_not_found: No such account exists',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PGAccountQueryOptimizeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
