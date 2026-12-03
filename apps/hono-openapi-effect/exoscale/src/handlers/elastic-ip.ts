import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ElasticIpSchema,
  InstanceRefSchema,
  ElasticIpHealthcheckSchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

export const elasticIpHandler = new Hono()
  .get(
    '/elastic-ip',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'elastic-ips': Schema.optionalKey(Schema.Array(ElasticIpSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Elastic IPs',
      operationId: 'list-elastic-ips',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/elastic-ip',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create an Elastic IP',
      operationId: 'create-elastic-ip',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          addressfamily: Schema.optionalKey(
            Schema.Literals(['inet4', 'inet6']).annotate({
              description: 'Elastic IP address family (default: :inet4)',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Elastic IP description' }),
          ),
          healthcheck: Schema.optionalKey(
            ElasticIpHealthcheckSchema.annotate({ description: 'Elastic IP healthcheck' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/elastic-ip/:id/:field',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reset an Elastic IP field to its default value',
      operationId: 'reset-elastic-ip-field',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          field: Schema.Literal('description'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:detach',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Detach a Compute instance from an Elastic IP',
      operationId: 'detach-instance-from-elastic-ip',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance: InstanceRefSchema.annotate({ description: 'Compute instance' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id:attach',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Attach a Compute instance to an Elastic IP',
      operationId: 'attach-instance-to-elastic-ip',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instance: InstanceRefSchema.annotate({ description: 'Compute instance' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/elastic-ip/:id',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ElasticIpSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Elastic IP details',
      operationId: 'get-elastic-ip',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/elastic-ip/:id',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update an Elastic IP',
      operationId: 'update-elastic-ip',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Elastic IP description' }),
          ),
          healthcheck: Schema.optionalKey(
            ElasticIpHealthcheckSchema.annotate({ description: 'Elastic IP healthcheck' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/elastic-ip/:id',
    describeRoute({
      tags: ['elastic-ip'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete an Elastic IP',
      operationId: 'delete-elastic-ip',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
