import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
              schema: resolver(type({ 'snapshots?': type(SnapshotSchema).array() })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('Template description'),
        'default-user?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template default user'),
        'ssh-key-enabled?': type('boolean').describe('Enable SSH key-based login in the template'),
        'password-enabled?': type('boolean').describe(
          'Enable password-based login in the template',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
