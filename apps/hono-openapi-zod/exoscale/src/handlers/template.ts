import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OperationSchema, TemplateSchema, ZoneSchema } from '../components'

export const templateHandler = new Hono()
  .get(
    '/template/:id',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(TemplateSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Template details',
      operationId: 'get-template',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/template/:id',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update template attributes',
      operationId: 'update-template',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Template name' }).exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Template Description' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/:id',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Copy a Template from a zone to another',
      operationId: 'copy-template',
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ 'target-zone': ZoneSchema.meta({ description: 'Target Zone name' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/template/:id',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a Template',
      operationId: 'delete-template',
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(z.object({ templates: z.array(TemplateSchema).exactOptional() })),
            },
          },
        },
      },
      description: '',
      summary: 'List Templates',
      operationId: 'list-templates',
    }),
    validator(
      'query',
      z.object({
        visibility: z.enum(['private', 'public']).exactOptional(),
        family: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template',
    describeRoute({
      tags: ['template'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Register a Template',
      operationId: 'register-template',
    }),
    validator(
      'json',
      z.object({
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Template with support for Application Consistent Snapshots' })
          .exactOptional(),
        maintainer: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template maintainer' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Template description' })
          .exactOptional(),
        'ssh-key-enabled': z.boolean().meta({ description: 'Enable SSH key-based login' }),
        name: z.string().min(1).max(255).meta({ description: 'Template name' }),
        'default-user': z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template default user' })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Template size' })
          .exactOptional(),
        'password-enabled': z.boolean().meta({ description: 'Enable password-based login' }),
        build: z.string().min(1).max(255).meta({ description: 'Template build' }).exactOptional(),
        checksum: z.string().min(1).meta({ description: 'Template MD5 checksum' }),
        'boot-mode': z
          .enum(['legacy', 'uefi'])
          .meta({ description: 'Boot mode (default: legacy)' })
          .exactOptional(),
        url: z.string().min(1).meta({ description: 'Template source URL' }),
        version: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template version' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
