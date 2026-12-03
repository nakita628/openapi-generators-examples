import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(TelegrafsSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ orgID: z.string().exactOptional() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(TelegrafSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', TelegrafPluginRequestSchema),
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
              schema: resolver(z.string()),
            },
            'application/json': { schema: resolver(TelegrafSchema) },
            'application/octet-stream': {
              example: '[agent]\ninterval = "10s"',
              schema: resolver(z.string()),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator(
      'header',
      z.object({
        'zap-trace-span': z.string().exactOptional(),
        accept: z
          .enum(['application/toml', 'application/json', 'application/octet-stream'])
          .default('application/toml')
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(TelegrafSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', TelegrafPluginRequestSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', LabelMappingSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ telegrafID: z.string(), labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ResourceMembersSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ResourceMemberSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', AddResourceMemberRequestBodySchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ userID: z.string(), telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ResourceOwnersSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ResourceOwnerSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', AddResourceMemberRequestBodySchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', z.object({ userID: z.string(), telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
