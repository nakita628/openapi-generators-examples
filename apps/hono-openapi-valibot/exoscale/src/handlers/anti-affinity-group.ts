import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(v.object({ 'anti-affinity-groups': v.array(AntiAffinityGroupSchema) })),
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Anti-affinity Group name'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Anti-affinity Group description'),
          ),
        ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
