import { Elysia, t } from 'elysia'
import {
  AddResourceMemberRequestBodySchema,
  ErrorSchema,
  LimitSchema,
  LinkSchema,
  LinksSchema,
  OrganizationSchema,
  OrganizationsSchema,
  PatchOrganizationRequestSchema,
  PostOrganizationRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  SecretKeysSchema,
  SecretKeysResponseSchema,
  SecretsSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { OrgsModel } from './model'

export const orgs = new Elysia()
  .model({
    AddResourceMemberRequestBody: AddResourceMemberRequestBodySchema,
    Error: ErrorSchema,
    Limit: LimitSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    Organization: OrganizationSchema,
    Organizations: OrganizationsSchema,
    PatchOrganizationRequest: PatchOrganizationRequestSchema,
    PostOrganizationRequest: PostOrganizationRequestSchema,
    ResourceMember: ResourceMemberSchema,
    ResourceMembers: ResourceMembersSchema,
    ResourceOwner: ResourceOwnerSchema,
    ResourceOwners: ResourceOwnersSchema,
    SecretKeys: SecretKeysSchema,
    SecretKeysResponse: SecretKeysResponseSchema,
    Secrets: SecretsSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/orgs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OrgsModel.GetOrgsQuery,
    headers: OrgsModel.GetOrgsHeaders,
    response: {
      200: 'Organizations',
      400: 'Error',
      401: OrgsModel.GetOrgsResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'List organizations',
      description:
        'Lists [organizations](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization/).\n\nTo limit which organizations are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all organizations up to the default `limit`.\n\n#### InfluxDB Cloud\n\n- Only returns the organization that owns the token passed in the request.\n\n#### Related guides\n\n- [View organizations](https://docs.influxdata.com/influxdb/cloud/organizations/view-orgs/)\n',
      operationId: 'GetOrgs',
    },
  })
  .post('/orgs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrgsModel.PostOrgsHeaders,
    body: 'PostOrganizationRequest',
    response: {
      201: 'Organization',
      400: 'Error',
      401: OrgsModel.PostOrgsResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Create an organization',
      description:
        "Creates an [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization)\nand returns the newly created organization.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to use this endpoint to create organizations.\n\n#### Related guides\n\n- [Manage organizations](https://docs.influxdata.com/influxdb/cloud/organizations)\n",
      operationId: 'PostOrgs',
    },
  })
  .get('/orgs/:orgID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.GetOrgsIDParams,
    headers: OrgsModel.GetOrgsIDHeaders,
    response: {
      200: 'Organization',
      401: OrgsModel.GetOrgsIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'Retrieve an organization',
      description:
        'Retrieves an organization.\n\nUse this endpoint to retrieve information for a specific organization.\n\n#### Related guides\n\n- [View organizations](https://docs.influxdata.com/influxdb/cloud/organizations/view-orgs/)\n',
      operationId: 'GetOrgsID',
    },
  })
  .delete('/orgs/:orgID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.DeleteOrgsIDParams,
    headers: OrgsModel.DeleteOrgsIDHeaders,
    response: {
      204: t.Void(),
      400: 'Error',
      401: OrgsModel.DeleteOrgsIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete an organization',
      description:
        "Deletes an organization.\n\nDeleting an organization from InfluxDB Cloud can't be undone.\nOnce deleted, all data associated with the organization is removed.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. Returns an HTTP `204` status code if queued; _error_ otherwise.\n  3. Handles the delete asynchronously.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\nand then responds with success or failure.\n\n#### Limitations\n\n- Only one organization can be deleted per request.\n\n#### Related guides\n\n- [Delete organizations](https://docs.influxdata.com/influxdb/cloud/organizations/delete-orgs/)\n",
      operationId: 'DeleteOrgsID',
    },
  })
  .patch('/orgs/:orgID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.PatchOrgsIDParams,
    headers: OrgsModel.PatchOrgsIDHeaders,
    body: 'PatchOrganizationRequest',
    response: {
      200: 'Organization',
      400: 'Error',
      401: OrgsModel.PatchOrgsIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Update an organization',
      description:
        'Updates an organization.\n\nUse this endpoint to update properties\n(`name`, `description`) of an organization.\n\nUpdating an organization’s name affects all resources that reference the\norganization by name, including the following:\n\n- Queries\n- Dashboards\n- Tasks\n- Telegraf configurations\n- Templates\n\nIf you change an organization name, be sure to update the organization name\nin these resources as well.\n\n#### Related Guides\n\n- [Update an organization](https://docs.influxdata.com/influxdb/cloud/organizations/update-org/)\n',
      operationId: 'PatchOrgsID',
    },
  })
  .get('/orgs/:orgID/secrets', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.GetOrgsIDSecretsParams,
    headers: OrgsModel.GetOrgsIDSecretsHeaders,
    response: { 200: 'SecretKeysResponse', default: 'Error' },
    detail: {
      tags: ['Secrets', 'Security and access endpoints'],
      summary: 'List all secret keys for an organization',
      operationId: 'GetOrgsIDSecrets',
    },
  })
  .patch('/orgs/:orgID/secrets', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.PatchOrgsIDSecretsParams,
    headers: OrgsModel.PatchOrgsIDSecretsHeaders,
    body: 'Secrets',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Secrets'],
      summary: 'Update secrets in an organization',
      operationId: 'PatchOrgsIDSecrets',
    },
  })
  .get('/orgs/:orgID/members', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.GetOrgsIDMembersParams,
    headers: OrgsModel.GetOrgsIDMembersHeaders,
    response: {
      200: 'ResourceMembers',
      400: 'Error',
      401: OrgsModel.GetOrgsIDMembersResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'List all members of an organization',
      description:
        "Lists all users that belong to an organization.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users\nwithin the organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve\nmembers for.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
      operationId: 'GetOrgsIDMembers',
    },
  })
  .post('/orgs/:orgID/members', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.PostOrgsIDMembersParams,
    headers: OrgsModel.PostOrgsIDMembersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: {
      201: 'ResourceMember',
      400: 'Error',
      401: OrgsModel.PostOrgsIDMembersResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Add a member to an organization',
      description:
        "Add a user to an organization.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users\nwithin the organization.\n\n#### InfluxDB Cloud\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add a member to.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
      operationId: 'PostOrgsIDMembers',
    },
  })
  .delete('/orgs/:orgID/members/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.DeleteOrgsIDMembersIDParams,
    headers: OrgsModel.DeleteOrgsIDMembersIDHeaders,
    response: {
      204: t.Void(),
      401: OrgsModel.DeleteOrgsIDMembersIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'Remove a member from an organization',
      description:
        "Removes a member from an organization.\n\nUse this endpoint to remove a user's member privileges for an organization.\nRemoving member privileges removes the user's `read` and `write` permissions\nfrom the organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to remove an\nowner from.\n\n#### Related guides\n\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
      operationId: 'DeleteOrgsIDMembersID',
    },
  })
  .get('/orgs/:orgID/owners', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.GetOrgsIDOwnersParams,
    headers: OrgsModel.GetOrgsIDOwnersHeaders,
    response: { 200: 'ResourceOwners', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'List all owners of an organization',
      description:
        "Lists all owners of an organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve a\nlist of owners from.\n",
      operationId: 'GetOrgsIDOwners',
    },
  })
  .post('/orgs/:orgID/owners', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.PostOrgsIDOwnersParams,
    headers: OrgsModel.PostOrgsIDOwnersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: {
      201: 'ResourceOwner',
      400: 'Error',
      401: OrgsModel.PostOrgsIDOwnersResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Add an owner to an organization',
      description:
        "Adds an owner to an organization.\n\nUse this endpoint to assign the organization `owner` role to a user.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add an owner for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n",
      operationId: 'PostOrgsIDOwners',
    },
  })
  .delete('/orgs/:orgID/owners/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.DeleteOrgsIDOwnersIDParams,
    headers: OrgsModel.DeleteOrgsIDOwnersIDHeaders,
    response: {
      204: t.Void(),
      401: OrgsModel.DeleteOrgsIDOwnersIDResponse401,
      404: 'Error',
      500: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'Remove an owner from an organization',
      description:
        "Removes an [owner](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#owner) from\nthe organization.\n\nOrganization owners have permission to delete organizations and remove user and member\npermissions from the organization.\n\n#### InfluxDB Cloud\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to\nremove an owner from.\n\n#### Related endpoints\n- [Authorizations](#tag/Authorizations-(API-tokens))\n",
      operationId: 'DeleteOrgsIDOwnersID',
    },
  })
  .post('/orgs/:orgID/secrets/delete', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.PostOrgsIDSecretsParams,
    headers: OrgsModel.PostOrgsIDSecretsHeaders,
    body: 'SecretKeys',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Secrets', 'Security and access endpoints'],
      summary: 'Delete secrets from an organization',
      operationId: 'PostOrgsIDSecrets',
    },
  })
  .delete('/orgs/:orgID/secrets/:secretID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.DeleteOrgsIDSecretsIDParams,
    headers: OrgsModel.DeleteOrgsIDSecretsIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Secrets', 'Security and access endpoints'],
      summary: 'Delete a secret from an organization',
      operationId: 'DeleteOrgsIDSecretsID',
    },
  })
  .get('/orgs/:orgID/limits', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.GetOrgLimitsIDParams,
    response: { 200: OrgsModel.GetOrgLimitsIDResponse200, default: 'Error' },
    detail: {
      tags: ['Limits'],
      summary: 'Retrieve limits for an organization',
      operationId: 'GetOrgLimitsID',
    },
  })
  .get('/orgs/:orgID/usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.GetOrgUsageIDParams,
    query: OrgsModel.GetOrgUsageIDQuery,
    response: { 200: t.Void(), default: 'Error' },
    detail: {
      tags: ['Usage'],
      summary: 'Retrieve usage for an organization',
      operationId: 'GetOrgUsageID',
    },
  })
