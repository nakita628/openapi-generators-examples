import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SnapshotSchema, OperationSchema } from '../components'

export const snapshotHandler = new Hono()
  .post(
    '/snapshot/:id:export',
    describeRoute({
      tags: ['snapshot'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Export a Snapshot',
      operationId: 'export-snapshot',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshot/:id',
    describeRoute({
      tags: ['snapshot'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(SnapshotSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Snapshot details',
      operationId: 'get-snapshot',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshot/:id',
    describeRoute({
      tags: ['snapshot'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a Snapshot',
      operationId: 'delete-snapshot',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshot',
    describeRoute({
      tags: ['snapshot'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(z.object({ snapshots: z.array(SnapshotSchema).exactOptional() })),
            },
          },
        },
      },
      description: '',
      summary: 'List Snapshots',
      operationId: 'list-snapshots',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshot/:id:promote',
    describeRoute({
      tags: ['snapshot', 'template'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Promote a Snapshot to a Template',
      operationId: 'promote-snapshot-to-template',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Template name' }),
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Template description' })
          .exactOptional(),
        'default-user': z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template default user' })
          .exactOptional(),
        'ssh-key-enabled': z
          .boolean()
          .meta({ description: 'Enable SSH key-based login in the template' })
          .exactOptional(),
        'password-enabled': z
          .boolean()
          .meta({ description: 'Enable password-based login in the template' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
