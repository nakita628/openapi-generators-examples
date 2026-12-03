import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddResourceMemberRequestBodySchema,
  ErrorSchema,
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
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    describeRoute({
      operationId: 'GetOrgs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationsSchema) } },
          description: 'A list of organizations',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all organizations',
      tags: ['Organizations'],
    }),
    validator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        descending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        userID: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs',
    describeRoute({
      operationId: 'PostOrgs',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'Organization created',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create an organization',
      tags: ['Organizations'],
    }),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', PostOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID',
    describeRoute({
      operationId: 'GetOrgsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'Organization details',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve an organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID',
    describeRoute({
      operationId: 'DeleteOrgsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Organization not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete an organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID',
    describeRoute({
      operationId: 'PatchOrgsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'Organization updated',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update an organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', PatchOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/members',
    describeRoute({
      operationId: 'GetOrgsIDMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceMembersSchema) } },
          description: 'A list of organization members',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Organization not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all members of an organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/members',
    describeRoute({
      operationId: 'PostOrgsIDMembers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceMemberSchema) } },
          description: 'Added to organization created',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to an organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/members/:userID',
    describeRoute({
      operationId: 'DeleteOrgsIDMembersID',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from an organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ userID: v.string(), orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/owners',
    describeRoute({
      operationId: 'GetOrgsIDOwners',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceOwnersSchema) } },
          description: 'A list of organization owners',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Organization not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all owners of an organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/owners',
    describeRoute({
      operationId: 'PostOrgsIDOwners',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceOwnerSchema) } },
          description: 'Organization owner added',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to an organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/owners/:userID',
    describeRoute({
      operationId: 'DeleteOrgsIDOwnersID',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from an organization',
      tags: ['Organizations'],
    }),
    validator('param', v.object({ userID: v.string(), orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/secrets',
    describeRoute({
      operationId: 'GetOrgsIDSecrets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretKeysResponseSchema) } },
          description: 'A list of all secret keys',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all secret keys for an organization',
      tags: ['Secrets', 'Organizations'],
    }),
    validator('param', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID/secrets',
    describeRoute({
      operationId: 'PatchOrgsIDSecrets',
      responses: {
        '204': { description: 'Keys successfully patched' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update secrets in an organization',
      tags: ['Secrets', 'Organizations'],
    }),
    validator('param', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', SecretsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/secrets/delete',
    describeRoute({
      operationId: 'PostOrgsIDSecrets',
      responses: {
        '204': { description: 'Keys successfully patched' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete secrets from an organization',
      tags: ['Secrets', 'Organizations'],
    }),
    validator('param', v.object({ orgID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', SecretKeysSchema),
    (c) => { throw new Error('Not implemented') },
  )
