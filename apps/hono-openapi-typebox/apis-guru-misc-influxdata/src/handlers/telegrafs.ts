import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddResourceMemberRequestBodySchema,
  ErrorSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  TelegrafSchema,
  TelegrafRequestSchema,
  TelegrafsSchema,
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TelegrafsSchema)) },
          },
          description: 'A list of Telegraf configurations',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all Telegraf configurations',
      tags: ['Telegrafs'],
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
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TelegrafSchema)) } },
          description: 'Telegraf configuration created',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a Telegraf configuration',
      tags: ['Telegrafs'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TelegrafRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID',
    describeRoute({
      operationId: 'GetTelegrafsID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TelegrafSchema)) },
            'application/octet-stream': {
              example: '[agent]\ninterval = "10s"',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/toml': {
              example: '[agent]\ninterval = "10s"',
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Telegraf configuration details',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a Telegraf configuration',
      tags: ['Telegrafs'],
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
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TelegrafSchema)) } },
          description: 'An updated Telegraf configurations',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a Telegraf configuration',
      tags: ['Telegrafs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ telegrafID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TelegrafRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telegrafs/:telegrafID',
    describeRoute({
      operationId: 'DeleteTelegrafsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a Telegraf configuration',
      tags: ['Telegrafs'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelsResponseSchema)) },
          },
          description: 'A list of all labels for a Telegraf config',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a Telegraf config',
      tags: ['Telegrafs'],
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
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
          description: 'The label added to the Telegraf config',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a Telegraf config',
      tags: ['Telegrafs'],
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
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Telegraf config not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a Telegraf config',
      tags: ['Telegrafs'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMembersSchema)) },
          },
          description: 'A list of Telegraf config members',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all users with member privileges for a Telegraf config',
      tags: ['Telegrafs'],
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
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMemberSchema)) },
          },
          description: 'Member added to Telegraf config',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to a Telegraf config',
      tags: ['Telegrafs'],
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
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from a Telegraf config',
      tags: ['Telegrafs'],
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
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnersSchema)) },
          },
          description: 'Returns Telegraf configuration owners as a ResourceOwners list',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all owners of a Telegraf configuration',
      tags: ['Telegrafs'],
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
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnerSchema)) },
          },
          description:
            'Telegraf configuration owner was added. Returns a ResourceOwner that references the User.',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to a Telegraf configuration',
      tags: ['Telegrafs'],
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
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from a Telegraf config',
      tags: ['Telegrafs'],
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
