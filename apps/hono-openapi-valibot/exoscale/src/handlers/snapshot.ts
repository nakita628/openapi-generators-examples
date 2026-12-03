import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  .get(
    '/snapshot',
    describeRoute({
      tags: ['snapshot'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ snapshots: v.array(SnapshotSchema) }))),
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
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Template name'),
        ),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Template description')),
        ),
        'default-user': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Template default user'),
          ),
        ),
        'ssh-key-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable SSH key-based login in the template')),
        ),
        'password-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable password-based login in the template')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
