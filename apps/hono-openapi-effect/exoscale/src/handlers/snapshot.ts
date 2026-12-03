import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SnapshotSchema, OperationSchema } from '../components'

export const snapshotHandler = new Hono()
  .post(
    '/snapshot/:id:export',
    describeRoute({
      tags: ['snapshot'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Export a Snapshot',
      operationId: 'export-snapshot',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnapshotSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Snapshot details',
      operationId: 'get-snapshot',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Snapshot',
      operationId: 'delete-snapshot',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ snapshots: Schema.optionalKey(Schema.Array(SnapshotSchema)) }),
                ),
              ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Promote a Snapshot to a Template',
      operationId: 'promote-snapshot-to-template',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Template name' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'Template description' }),
          ),
          'default-user': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Template default user' }),
          ),
          'ssh-key-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable SSH key-based login in the template' }),
          ),
          'password-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable password-based login in the template' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
