import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        name: z.string().max(255).nullable().meta({ description: 'Snapshot name' }).exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
                z.object({
                  'block-storage-snapshots': z.array(BlockStorageSnapshotSchema).exactOptional(),
                }),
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
