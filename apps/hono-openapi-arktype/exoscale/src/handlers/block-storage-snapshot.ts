import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LabelsSchema, OperationSchema, BlockStorageSnapshotSchema } from '../components'

export const blockStorageSnapshotHandler = new Hono()
  .get(
    '/block-storage-snapshot/:id',
    describeRoute({
      tags: ['block-storage'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(BlockStorageSnapshotSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve block storage snapshot details',
      operationId: 'get-block-storage-snapshot',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/block-storage-snapshot/:id',
    describeRoute({
      tags: ['block-storage'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update block storage volume snapshot',
      operationId: 'update-block-storage-snapshot',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Snapshot name'),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/block-storage-snapshot/:id',
    describeRoute({
      tags: ['block-storage'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a block storage snapshot, data will be unrecoverable',
      operationId: 'delete-block-storage-snapshot',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/block-storage-snapshot',
    describeRoute({
      tags: ['block-storage'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'block-storage-snapshots?': type(BlockStorageSnapshotSchema).array() }),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List block storage snapshots',
      operationId: 'list-block-storage-snapshots',
    }),
    (c) => { throw new Error('Not implemented') },
  )
