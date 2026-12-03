import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  'anti-affinity-groups': z.array(AntiAffinityGroupSchema).exactOptional(),
                }),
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
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Anti-affinity Group name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Anti-affinity Group description' })
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
