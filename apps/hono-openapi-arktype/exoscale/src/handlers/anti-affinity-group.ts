import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OperationSchema, AntiAffinityGroupSchema } from '../components'

export const antiAffinityGroupHandler = new Hono()
  .get(
    '/anti-affinity-group',
    describeRoute({
      tags: ['anti-affinity-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'anti-affinity-groups?': type(AntiAffinityGroupSchema).array() }),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Anti-affinity Groups',
      operationId: 'list-anti-affinity-groups',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anti-affinity-group',
    describeRoute({
      tags: ['anti-affinity-group'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create an Anti-affinity Group',
      operationId: 'create-anti-affinity-group',
    }),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Anti-affinity Group name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Anti-affinity Group description'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anti-affinity-group/:id',
    describeRoute({
      tags: ['anti-affinity-group'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(AntiAffinityGroupSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Anti-affinity Group details',
      operationId: 'get-anti-affinity-group',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/anti-affinity-group/:id',
    describeRoute({
      tags: ['anti-affinity-group'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete an Anti-affinity Group',
      operationId: 'delete-anti-affinity-group',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
