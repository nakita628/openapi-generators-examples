import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ErrorSchema,
  TelegrafPluginRequestSchema,
  TelegrafSchema,
  TelegrafsSchema,
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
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

export const telegrafsHandler = new Hono()
  .get(
    '/telegrafs',
    describeRoute({
      operationId: 'GetTelegrafs',
      tags: ['Telegrafs'],
      summary: 'List all Telegraf configurations',
      responses: {
        '200': {
          description: 'A list of Telegraf configurations',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TelegrafsSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ orgID: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs',
    describeRoute({
      operationId: 'PostTelegrafs',
      tags: ['Telegrafs'],
      summary: 'Create a Telegraf configuration',
      responses: {
        '201': {
          description: 'Telegraf configuration created',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TelegrafSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TelegrafPluginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID',
    describeRoute({
      operationId: 'GetTelegrafsID',
      tags: ['Telegrafs'],
      summary: 'Retrieve a Telegraf configuration',
      responses: {
        '200': {
          description: 'Telegraf configuration details',
          content: {
            'application/toml': {
              example: '[agent]\ninterval = "10s"',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(TelegrafSchema)) },
            'application/octet-stream': {
              example: '[agent]\ninterval = "10s"',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ telegrafID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'zap-trace-span': Type.Optional(Type.String()),
          accept: Type.Optional(
            Type.Union(
              [
                Type.Literal('application/toml'),
                Type.Literal('application/json'),
                Type.Literal('application/octet-stream'),
              ],
              { default: 'application/toml' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/telegrafs/:telegrafID',
    describeRoute({
      operationId: 'PutTelegrafsID',
      tags: ['Telegrafs'],
      summary: 'Update a Telegraf configuration',
      responses: {
        '200': {
          description: 'An updated Telegraf configurations',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TelegrafSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ telegrafID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TelegrafPluginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telegrafs/:telegrafID',
    describeRoute({
      operationId: 'DeleteTelegrafsID',
      tags: ['Telegrafs'],
      summary: 'Delete a Telegraf configuration',
      responses: {
        '204': { description: 'Delete has been accepted' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ telegrafID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID/labels',
    describeRoute({
      operationId: 'GetTelegrafsIDLabels',
      tags: ['Telegrafs'],
      summary: 'List all labels for a Telegraf config',
      responses: {
        '200': {
          description: 'A list of all labels for a Telegraf config',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelsResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ telegrafID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs/:telegrafID/labels',
    describeRoute({
      operationId: 'PostTelegrafsIDLabels',
      tags: ['Telegrafs'],
      summary: 'Add a label to a Telegraf config',
      responses: {
        '201': {
          description: 'The label added to the Telegraf config',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ telegrafID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telegrafs/:telegrafID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteTelegrafsIDLabelsID',
      tags: ['Telegrafs'],
      summary: 'Delete a label from a Telegraf config',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'Telegraf config not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ telegrafID: Type.String(), labelID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID/members',
    describeRoute({
      operationId: 'GetTelegrafsIDMembers',
      tags: ['Telegrafs'],
      summary: 'List all users with member privileges for a Telegraf config',
      responses: {
        '200': {
          description: 'A list of Telegraf config members',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMembersSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ telegrafID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs/:telegrafID/members',
    describeRoute({
      operationId: 'PostTelegrafsIDMembers',
      tags: ['Telegrafs'],
      summary: 'Add a member to a Telegraf config',
      responses: {
        '201': {
          description: 'Member added to Telegraf config',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMemberSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ telegrafID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telegrafs/:telegrafID/members/:userID',
    describeRoute({
      operationId: 'DeleteTelegrafsIDMembersID',
      tags: ['Telegrafs'],
      summary: 'Remove a member from a Telegraf config',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userID: Type.String(), telegrafID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID/owners',
    describeRoute({
      operationId: 'GetTelegrafsIDOwners',
      tags: ['Telegrafs'],
      summary: 'List all owners of a Telegraf configuration',
      responses: {
        '200': {
          description: 'Returns Telegraf configuration owners as a ResourceOwners list',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnersSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ telegrafID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs/:telegrafID/owners',
    describeRoute({
      operationId: 'PostTelegrafsIDOwners',
      tags: ['Telegrafs'],
      summary: 'Add an owner to a Telegraf configuration',
      responses: {
        '201': {
          description:
            'Telegraf configuration owner was added. Returns a ResourceOwner that references the User.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnerSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ telegrafID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telegrafs/:telegrafID/owners/:userID',
    describeRoute({
      operationId: 'DeleteTelegrafsIDOwnersID',
      tags: ['Telegrafs'],
      summary: 'Remove an owner from a Telegraf config',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userID: Type.String(), telegrafID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
