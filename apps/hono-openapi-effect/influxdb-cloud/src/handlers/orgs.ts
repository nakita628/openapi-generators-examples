import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  LinksSchema,
  OrganizationSchema,
  OrganizationsSchema,
  PostOrganizationRequestSchema,
  PatchOrganizationRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ErrorSchema,
  SecretsSchema,
  SecretKeysSchema,
  SecretKeysResponseSchema,
  AddResourceMemberRequestBodySchema,
  LimitSchema,
  AuthorizationErrorResponse,
  BadRequestErrorResponse,
  GeneralServerErrorResponse,
  InternalServerErrorResponse,
  ResourceNotFoundErrorResponse,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    describeRoute({
      operationId: 'GetOrgs',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'List organizations',
      description:
        'Lists [organizations](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization/).\n\nTo limit which organizations are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all organizations up to the default `limit`.\n\n#### InfluxDB Cloud\n\n- Only returns the organization that owns the token passed in the request.\n\n#### Related guides\n\n- [View organizations](https://docs.influxdata.com/influxdb/cloud/organizations/view-orgs/)\n',
      responses: {
        '200': {
          description: 'Success. The response body contains a list of organizations.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationsSchema)),
              examples: {
                successResponse: {
                  value: {
                    links: { self: '/api/v2/orgs' },
                    orgs: [
                      {
                        links: {
                          buckets: '/api/v2/buckets?org=INFLUX_ORG',
                          dashboards: '/api/v2/dashboards?org=INFLUX_ORG',
                          labels: '/api/v2/orgs/INFLUX_ORG_ID/labels',
                          logs: '/api/v2/orgs/INFLUX_ORG_ID/logs',
                          members: '/api/v2/orgs/INFLUX_ORG_ID/members',
                          owners: '/api/v2/orgs/INFLUX_ORG_ID/owners',
                          secrets: '/api/v2/orgs/INFLUX_ORG_ID/secrets',
                          self: '/api/v2/orgs/INFLUX_ORG_ID',
                          tasks: '/api/v2/tasks?org=InfluxData',
                        },
                        id: 'INFLUX_ORG_ID',
                        name: 'INFLUX_ORG',
                        description: 'Example InfluxDB organization',
                        createdAt: '2022-07-17T23:00:30.778487Z',
                        updatedAt: '2022-07-17T23:00:30.778487Z',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          descending: Schema.String.check(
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
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          userID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs',
    describeRoute({
      operationId: 'PostOrgs',
      tags: ['Organizations'],
      summary: 'Create an organization',
      description:
        "Creates an [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization)\nand returns the newly created organization.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to use this endpoint to create organizations.\n\n#### Related guides\n\n- [Manage organizations](https://docs.influxdata.com/influxdb/cloud/organizations)\n",
      responses: {
        '201': {
          description: 'Created. The response body contains the organization information.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)),
              examples: {
                successResponse: {
                  value: {
                    links: {
                      buckets: '/api/v2/buckets?org=INFLUX_ORG',
                      dashboards: '/api/v2/dashboards?org=INFLUX_ORG',
                      labels: '/api/v2/orgs/INFLUX_ORG_ID/labels',
                      logs: '/api/v2/orgs/INFLUX_ORG_ID/logs',
                      members: '/api/v2/orgs/INFLUX_ORG_ID/members',
                      owners: '/api/v2/orgs/INFLUX_ORG_ID/owners',
                      secrets: '/api/v2/orgs/INFLUX_ORG_ID/secrets',
                      self: '/api/v2/orgs/INFLUX_ORG_ID',
                      tasks: '/api/v2/tasks?org=INFLUX_ORG',
                    },
                    id: 'INFLUX_ORG_ID',
                    name: 'INFLUX_ORG',
                    description: '',
                    createdAt: '2022-08-24T23:05:52.881317Z',
                    updatedAt: '2022-08-24T23:05:52.881318Z',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostOrganizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID',
    describeRoute({
      operationId: 'GetOrgsID',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'Retrieve an organization',
      description:
        'Retrieves an organization.\n\nUse this endpoint to retrieve information for a specific organization.\n\n#### Related guides\n\n- [View organizations](https://docs.influxdata.com/influxdb/cloud/organizations/view-orgs/)\n',
      responses: {
        '200': {
          description: 'Success.\nThe response body contains the organization information.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
          },
        },
        '401': AuthorizationErrorResponse,
        '404': {
          description: 'Not found.\nOrganization not found.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                notFound: {
                  summary: "The requested organization wasn't found.\n",
                  value: { code: 'not found', message: 'organization not found' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID',
    describeRoute({
      operationId: 'DeleteOrgsID',
      tags: ['Organizations'],
      summary: 'Delete an organization',
      description:
        "Deletes an organization.\n\nDeleting an organization from InfluxDB Cloud can't be undone.\nOnce deleted, all data associated with the organization is removed.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. Returns an HTTP `204` status code if queued; _error_ otherwise.\n  3. Handles the delete asynchronously.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\nand then responds with success or failure.\n\n#### Limitations\n\n- Only one organization can be deleted per request.\n\n#### Related guides\n\n- [Delete organizations](https://docs.influxdata.com/influxdb/cloud/organizations/delete-orgs/)\n",
      responses: {
        '204': {
          description:
            'Success.\n\n#### InfluxDB Cloud\n  - The organization is queued for deletion.\n\n#### InfluxDB OSS\n  - The organization is deleted.\n',
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': {
          description: "Not found.\nInfluxDB can't find the organization.\n",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                notFound: {
                  summary: 'The requested organization was not found.\n',
                  value: { code: 'not found', message: 'org not found' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID',
    describeRoute({
      operationId: 'PatchOrgsID',
      tags: ['Organizations'],
      summary: 'Update an organization',
      description:
        'Updates an organization.\n\nUse this endpoint to update properties\n(`name`, `description`) of an organization.\n\nUpdating an organization’s name affects all resources that reference the\norganization by name, including the following:\n\n- Queries\n- Dashboards\n- Tasks\n- Telegraf configurations\n- Templates\n\nIf you change an organization name, be sure to update the organization name\nin these resources as well.\n\n#### Related Guides\n\n- [Update an organization](https://docs.influxdata.com/influxdb/cloud/organizations/update-org/)\n',
      responses: {
        '200': {
          description: 'Success. The response body contains the updated organization.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchOrganizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/secrets',
    describeRoute({
      operationId: 'GetOrgsIDSecrets',
      tags: ['Secrets', 'Security and access endpoints'],
      summary: 'List all secret keys for an organization',
      responses: {
        '200': {
          description: 'A list of all secret keys',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecretKeysResponseSchema)),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID/secrets',
    describeRoute({
      operationId: 'PatchOrgsIDSecrets',
      tags: ['Secrets'],
      summary: 'Update secrets in an organization',
      responses: {
        '204': { description: 'Keys successfully patched' },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SecretsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/members',
    describeRoute({
      operationId: 'GetOrgsIDMembers',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'List all members of an organization',
      description:
        "Lists all users that belong to an organization.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users\nwithin the organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve\nmembers for.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
      responses: {
        '200': {
          description:
            'Success.\nThe response body contains a list of all users within the organization.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceMembersSchema)),
              examples: {
                successResponse: {
                  value: {
                    links: { self: '/api/v2/orgs/055aa4783aa38398/members' },
                    users: [
                      {
                        role: 'member',
                        links: { self: '/api/v2/users/791df274afd48a83' },
                        id: '791df274afd48a83',
                        name: 'example_user_1',
                        status: 'active',
                      },
                      {
                        role: 'owner',
                        links: { self: '/api/v2/users/09cfb87051cbe000' },
                        id: '09cfb87051cbe000',
                        name: 'example_user_2',
                        status: 'active',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': {
          description: "Not found.\nInfluxDB can't find the organization.\n",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                notFound: {
                  summary: "The requested organization wasn't found.\n",
                  value: { code: 'not found', message: '404 page not found' },
                },
              },
            },
          },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/members',
    describeRoute({
      operationId: 'PostOrgsIDMembers',
      tags: ['Organizations'],
      summary: 'Add a member to an organization',
      description:
        "Add a user to an organization.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users\nwithin the organization.\n\n#### InfluxDB Cloud\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add a member to.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
      responses: {
        '201': {
          description: 'Success.\nThe response body contains the user information.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceMemberSchema)),
              examples: {
                successResponse: {
                  value: {
                    role: 'member',
                    links: { self: '/api/v2/users/09cfb87051cbe000' },
                    id: '09cfb87051cbe000',
                    name: 'example_user_1',
                    status: 'active',
                  },
                },
              },
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/members/:userID',
    describeRoute({
      operationId: 'DeleteOrgsIDMembersID',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'Remove a member from an organization',
      description:
        "Removes a member from an organization.\n\nUse this endpoint to remove a user's member privileges for an organization.\nRemoving member privileges removes the user's `read` and `write` permissions\nfrom the organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to remove an\nowner from.\n\n#### Related guides\n\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
      responses: {
        '204': { description: 'Success.\nThe user is no longer a member of the organization.\n' },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, orgID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/owners',
    describeRoute({
      operationId: 'GetOrgsIDOwners',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'List all owners of an organization',
      description:
        "Lists all owners of an organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve a\nlist of owners from.\n",
      responses: {
        '200': {
          description: 'A list of organization owners',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceOwnersSchema)),
              examples: {
                successResponse: {
                  value: {
                    links: { self: '/api/v2/orgs/055aa4783aa38398/owners' },
                    users: [
                      {
                        role: 'owner',
                        links: { self: '/api/v2/users/09cfb87051cbe000' },
                        id: '09cfb87051cbe000',
                        name: 'example_user_2',
                        status: 'active',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Organization not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/owners',
    describeRoute({
      operationId: 'PostOrgsIDOwners',
      tags: ['Organizations'],
      summary: 'Add an owner to an organization',
      description:
        "Adds an owner to an organization.\n\nUse this endpoint to assign the organization `owner` role to a user.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add an owner for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n",
      responses: {
        '201': {
          description:
            'Success. The user is an owner of the organization.\nThe response body contains the owner with role and user detail.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceOwnerSchema)),
            },
          },
        },
        '400': BadRequestErrorResponse,
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/owners/:userID',
    describeRoute({
      operationId: 'DeleteOrgsIDOwnersID',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'Remove an owner from an organization',
      description:
        "Removes an [owner](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#owner) from\nthe organization.\n\nOrganization owners have permission to delete organizations and remove user and member\npermissions from the organization.\n\n#### InfluxDB Cloud\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to\nremove an owner from.\n\n#### Related endpoints\n- [Authorizations](#tag/Authorizations-(API-tokens))\n",
      responses: {
        '204': { description: 'Success.\nThe user is no longer an owner of the organization.\n' },
        '401': AuthorizationErrorResponse,
        '404': ResourceNotFoundErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, orgID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/secrets/delete',
    describeRoute({
      deprecated: true,
      operationId: 'PostOrgsIDSecrets',
      tags: ['Secrets', 'Security and access endpoints'],
      summary: 'Delete secrets from an organization',
      responses: {
        '204': { description: 'Keys successfully patched' },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SecretKeysSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/secrets/:secretID',
    describeRoute({
      operationId: 'DeleteOrgsIDSecretsID',
      tags: ['Secrets', 'Security and access endpoints'],
      summary: 'Delete a secret from an organization',
      responses: {
        '204': { description: 'Keys successfully deleted' },
        default: GeneralServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String, secretID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/limits',
    describeRoute({
      tags: ['Limits'],
      summary: 'Retrieve limits for an organization',
      operationId: 'GetOrgLimitsID',
      responses: {
        '200': {
          description: 'Limits defined for the organization.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    links: Schema.optionalKey(LinksSchema),
                    limits: Schema.optionalKey(LimitSchema),
                  }).annotate({
                    description: 'These are org limits similar to those configured in/by quartz.',
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/usage',
    describeRoute({
      tags: ['Usage'],
      summary: 'Retrieve usage for an organization',
      operationId: 'GetOrgUsageID',
      responses: {
        '200': {
          description: 'Usage data',
          headers: {
            'Content-Encoding': {
              description:
                'Lists any encodings (usually compression algorithms) that have been applied to the response payload.',
              schema: {
                type: 'string',
                description:
                  'The content coding. `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
                default: 'identity',
                enum: ['gzip', 'identity'],
              },
            },
          },
          content: {
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      '#group,false,false,true,true,false,false,true,true,true,true #datatype,string,long,dateTime:RFC3339,dateTime:RFC3339,dateTime:RFC3339,double,string,string,string,string #default,_result,,,,,,,,, ,result,table,_start,_stop,_time,_value,_field,_measurement,bucket_id,org_id ,,0,2021-05-10T14:25:10.865702397Z,2021-05-10T15:25:10.865702397Z,2021-05-10T15:00:00Z,5434066,gauge,storage_usage_bucket_bytes,2f6ba0cf9a2fdcbb,cec6fc1d2176dc11 ,,1,2021-05-10T14:25:10.865702397Z,2021-05-10T15:25:10.865702397Z,2021-05-10T15:00:00Z,9924053.966666665,gauge,storage_usage_bucket_bytes,8af67bcaf69d9daf,cec6fc1d2176dc11\n',
                    ],
                  }),
                ),
              ),
            },
          },
        },
        default: GeneralServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          stop: Schema.optionalKey(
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
          raw: Schema.String.check(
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
