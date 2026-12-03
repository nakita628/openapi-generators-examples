import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  SSHKeySchema,
  SSHKeyCreateInputSchema,
  SSHKeyInputSchema,
  SSHKeyListSchema,
} from '../components'

export const sshKeysHandler = new Hono()
  .get(
    '/ssh-keys',
    describeRoute({
      description: 'Returns a collection of the user’s ssh keys.',
      operationId: 'findSSHKeys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SSHKeyListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
      },
      summary: 'Retrieve all ssh keys',
      tags: ['SSHKeys'],
    }),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ssh-keys',
    describeRoute({
      description: 'Creates a ssh key.',
      operationId: 'createSSHKey',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SSHKeySchema) } },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create a ssh key for the current user',
      tags: ['SSHKeys'],
    }),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', SSHKeyCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ssh-keys/:id',
    describeRoute({
      description: 'Returns a single ssh key if the user has access',
      operationId: 'findSSHKeyById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SSHKeySchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve a ssh key',
      tags: ['SSHKeys'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ssh-keys/:id',
    describeRoute({
      description: 'Updates the ssh key.',
      operationId: 'updateSSHKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SSHKeySchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Update the ssh key',
      tags: ['SSHKeys'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', SSHKeyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ssh-keys/:id',
    describeRoute({
      description: 'Deletes the ssh key.',
      operationId: 'deleteSSHKey',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Delete the ssh key',
      tags: ['SSHKeys'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
