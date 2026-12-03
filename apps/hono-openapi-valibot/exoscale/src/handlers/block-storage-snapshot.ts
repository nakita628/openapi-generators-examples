import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          name: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Snapshot name'),
          ),
          labels: v.pipe(v.nullable(LabelsSchema), v.description('Resource labels')),
        }),
      ),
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
    '/block-storage-snapshot',
    describeRoute({
      tags: ['block-storage'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ 'block-storage-snapshots': v.array(BlockStorageSnapshotSchema) }),
                ),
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
