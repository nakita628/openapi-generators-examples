import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationsSchema)),
            },
          },
          description: 'A list of organizations',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all organizations',
      tags: ['Organizations'],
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
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'Organization created',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Create an organization',
      tags: ['Organizations'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'Organization details',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve an organization',
      tags: ['Organizations'],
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
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Organization not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete an organization',
      tags: ['Organizations'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'Organization updated',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Update an organization',
      tags: ['Organizations'],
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
    '/orgs/:orgID/members',
    describeRoute({
      operationId: 'GetOrgsIDMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceMembersSchema)),
            },
          },
          description: 'A list of organization members',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Organization not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all members of an organization',
      tags: ['Organizations'],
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
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceMemberSchema)),
            },
          },
          description: 'Added to organization created',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to an organization',
      tags: ['Organizations'],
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
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from an organization',
      tags: ['Organizations'],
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
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceOwnersSchema)),
            },
          },
          description: 'A list of organization owners',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Organization not found',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all owners of an organization',
      tags: ['Organizations'],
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
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceOwnerSchema)),
            },
          },
          description: 'Organization owner added',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to an organization',
      tags: ['Organizations'],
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
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from an organization',
      tags: ['Organizations'],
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
    '/orgs/:orgID/secrets',
    describeRoute({
      operationId: 'GetOrgsIDSecrets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SecretKeysResponseSchema)),
            },
          },
          description: 'A list of all secret keys',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'List all secret keys for an organization',
      tags: ['Secrets', 'Organizations'],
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
      responses: {
        '204': { description: 'Keys successfully patched' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Update secrets in an organization',
      tags: ['Secrets', 'Organizations'],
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
  .post(
    '/orgs/:orgID/secrets/delete',
    describeRoute({
      operationId: 'PostOrgsIDSecrets',
      responses: {
        '204': { description: 'Keys successfully patched' },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete secrets from an organization',
      tags: ['Secrets', 'Organizations'],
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
