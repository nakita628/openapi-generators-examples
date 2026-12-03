import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const telegrafsHandler = new Hono()
  .get(
    '/telegrafs',
    describeRoute({
      operationId: 'GetTelegrafs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TelegrafsSchema) } },
          description: 'A list of Telegraf configurations',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all Telegraf configurations',
      tags: ['Telegrafs'],
    }),
    validator('query', z.object({ orgID: z.string().exactOptional() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs',
    describeRoute({
      operationId: 'PostTelegrafs',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TelegrafSchema) } },
          description: 'Telegraf configuration created',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a Telegraf configuration',
      tags: ['Telegrafs'],
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', TelegrafRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID',
    describeRoute({
      operationId: 'GetTelegrafsID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TelegrafSchema) },
            'application/octet-stream': {
              example: '[agent]\ninterval = "10s"',
              schema: resolver(z.string()),
            },
            'application/toml': {
              example: '[agent]\ninterval = "10s"',
              schema: resolver(z.string()),
            },
          },
          description: 'Telegraf configuration details',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a Telegraf configuration',
      tags: ['Telegrafs'],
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
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TelegrafSchema) } },
          description: 'An updated Telegraf configurations',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a Telegraf configuration',
      tags: ['Telegrafs'],
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', TelegrafRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/telegrafs/:telegrafID',
    describeRoute({
      operationId: 'DeleteTelegrafsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a Telegraf configuration',
      tags: ['Telegrafs'],
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID/labels',
    describeRoute({
      operationId: 'GetTelegrafsIDLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
          description: 'A list of all labels for a Telegraf config',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a Telegraf config',
      tags: ['Telegrafs'],
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs/:telegrafID/labels',
    describeRoute({
      operationId: 'PostTelegrafsIDLabels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
          description: 'The label added to the Telegraf config',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a Telegraf config',
      tags: ['Telegrafs'],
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
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Telegraf config not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a Telegraf config',
      tags: ['Telegrafs'],
    }),
    validator('param', z.object({ telegrafID: z.string(), labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID/members',
    describeRoute({
      operationId: 'GetTelegrafsIDMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceMembersSchema) } },
          description: 'A list of Telegraf config members',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all users with member privileges for a Telegraf config',
      tags: ['Telegrafs'],
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs/:telegrafID/members',
    describeRoute({
      operationId: 'PostTelegrafsIDMembers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceMemberSchema) } },
          description: 'Member added to Telegraf config',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to a Telegraf config',
      tags: ['Telegrafs'],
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
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from a Telegraf config',
      tags: ['Telegrafs'],
    }),
    validator('param', z.object({ userID: z.string(), telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telegrafs/:telegrafID/owners',
    describeRoute({
      operationId: 'GetTelegrafsIDOwners',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceOwnersSchema) } },
          description: 'Returns Telegraf configuration owners as a ResourceOwners list',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all owners of a Telegraf configuration',
      tags: ['Telegrafs'],
    }),
    validator('param', z.object({ telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/telegrafs/:telegrafID/owners',
    describeRoute({
      operationId: 'PostTelegrafsIDOwners',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceOwnerSchema) } },
          description:
            'Telegraf configuration owner was added. Returns a ResourceOwner that references the User.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to a Telegraf configuration',
      tags: ['Telegrafs'],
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
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from a Telegraf config',
      tags: ['Telegrafs'],
    }),
    validator('param', z.object({ userID: z.string(), telegrafID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
