import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SshKeySchema, OperationSchema } from '../components'

export const sshKeyHandler = new Hono()
  .get(
    '/ssh-key/:name',
    describeRoute({
      tags: ['ssh-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SshKeySchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve SSH key details',
      operationId: 'get-ssh-key',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-key/:name',
    describeRoute({
      tags: ['ssh-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a SSH key',
      operationId: 'delete-ssh-key',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ssh-key',
    describeRoute({
      tags: ['ssh-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ 'ssh-keys': Schema.optionalKey(Schema.Array(SshKeySchema)) }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List SSH keys',
      operationId: 'list-ssh-keys',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ssh-key',
    describeRoute({
      tags: ['ssh-key'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Import SSH key',
      operationId: 'register-ssh-key',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/),
          ).annotate({ description: 'SSH key name' }),
          'public-key': Schema.String.annotate({ description: 'Public key value' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
