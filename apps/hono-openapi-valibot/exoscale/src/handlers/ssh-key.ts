import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SshKeySchema, OperationSchema } from '../components'

export const sshKeyHandler = new Hono()
  .get(
    '/ssh-key/:name',
    describeRoute({
      tags: ['ssh-key'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(SshKeySchema) } },
        },
      },
      description: '',
      summary: 'Retrieve SSH key details',
      operationId: 'get-ssh-key',
    }),
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-key/:name',
    describeRoute({
      tags: ['ssh-key'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a SSH key',
      operationId: 'delete-ssh-key',
    }),
    validator('param', v.object({ name: v.string() })),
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
              schema: resolver(v.partial(v.object({ 'ssh-keys': v.array(SshKeySchema) }))),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Import SSH key',
      operationId: 'register-ssh-key',
    }),
    validator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)),
          v.description('SSH key name'),
        ),
        'public-key': v.pipe(v.string(), v.description('Public key value')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
