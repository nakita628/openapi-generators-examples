import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'anti-affinity-groups': Schema.optionalKey(
                      Schema.Array(AntiAffinityGroupSchema),
                    ),
                  }),
                ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create an Anti-affinity Group',
      operationId: 'create-anti-affinity-group',
    }),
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
          ).annotate({ description: 'Anti-affinity Group name' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Anti-affinity Group description' }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AntiAffinityGroupSchema)),
            },
          },
        },
      },
      description: '',
      summary: 'Retrieve Anti-affinity Group details',
      operationId: 'get-anti-affinity-group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/anti-affinity-group/:id',
    describeRoute({
      tags: ['anti-affinity-group'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete an Anti-affinity Group',
      operationId: 'delete-anti-affinity-group',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
