import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    describeRoute({
      operationId: 'GetOrgs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationsSchema)) },
          },
          description: 'A list of organizations',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all organizations',
      tags: ['Organizations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
          descending: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          org: Type.Optional(Type.String()),
          orgID: Type.Optional(Type.String()),
          userID: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs',
    describeRoute({
      operationId: 'PostOrgs',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'Organization created',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create an organization',
      tags: ['Organizations'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PostOrganizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID',
    describeRoute({
      operationId: 'GetOrgsID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'Organization details',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID',
    describeRoute({
      operationId: 'DeleteOrgsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Organization not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID',
    describeRoute({
      operationId: 'PatchOrgsID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'Organization updated',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PatchOrganizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/members',
    describeRoute({
      operationId: 'GetOrgsIDMembers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMembersSchema)) },
          },
          description: 'A list of organization members',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Organization not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all members of an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/members',
    describeRoute({
      operationId: 'PostOrgsIDMembers',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMemberSchema)) },
          },
          description: 'Added to organization created',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/members/:userID',
    describeRoute({
      operationId: 'DeleteOrgsIDMembersID',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from an organization',
      tags: ['Organizations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userID: Type.String(), orgID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/owners',
    describeRoute({
      operationId: 'GetOrgsIDOwners',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnersSchema)) },
          },
          description: 'A list of organization owners',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Organization not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all owners of an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/owners',
    describeRoute({
      operationId: 'PostOrgsIDOwners',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnerSchema)) },
          },
          description: 'Organization owner added',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to an organization',
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:orgID/owners/:userID',
    describeRoute({
      operationId: 'DeleteOrgsIDOwnersID',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from an organization',
      tags: ['Organizations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userID: Type.String(), orgID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgID/secrets',
    describeRoute({
      operationId: 'GetOrgsIDSecrets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SecretKeysResponseSchema)) },
          },
          description: 'A list of all secret keys',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all secret keys for an organization',
      tags: ['Secrets', 'Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:orgID/secrets',
    describeRoute({
      operationId: 'PatchOrgsIDSecrets',
      responses: {
        '204': { description: 'Keys successfully patched' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update secrets in an organization',
      tags: ['Secrets', 'Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(SecretsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:orgID/secrets/delete',
    describeRoute({
      operationId: 'PostOrgsIDSecrets',
      responses: {
        '204': { description: 'Keys successfully patched' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete secrets from an organization',
      tags: ['Secrets', 'Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(SecretKeysSchema)),
    (c) => { throw new Error('Not implemented') },
  )
