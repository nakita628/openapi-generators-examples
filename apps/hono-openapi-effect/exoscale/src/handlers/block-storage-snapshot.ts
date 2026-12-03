import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { LabelsSchema, OperationSchema, BlockStorageSnapshotSchema } from '../components'

export const blockStorageSnapshotHandler = new Hono()
  .get(
    '/block-storage-snapshot/:id',
    describeRoute({
      tags: ['block-storage'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BlockStorageSnapshotSchema)),
            },
          },
        },
      },
      description: '',
      summary: 'Retrieve block storage snapshot details',
      operationId: 'get-block-storage-snapshot',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update block storage volume snapshot',
      operationId: 'update-block-storage-snapshot',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'Snapshot name' }),
          ),
          labels: Schema.optionalKey(
            Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
          ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a block storage snapshot, data will be unrecoverable',
      operationId: 'delete-block-storage-snapshot',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'block-storage-snapshots': Schema.optionalKey(
                      Schema.Array(BlockStorageSnapshotSchema),
                    ),
                  }),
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
