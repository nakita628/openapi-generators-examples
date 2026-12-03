import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template name'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template Description'),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ 'target-zone': ZoneSchema.describe('Target Zone name') })),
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
    validator('param', type({ id: 'string.uuid' })),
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
              schema: resolver(type({ 'templates?': type(TemplateSchema).array() })),
            },
          },
        },
      },
      description: '',
      summary: 'List Templates',
      operationId: 'list-templates',
    }),
    validator('query', type({ 'visibility?': "'private' | 'public'", 'family?': 'string' })),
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
      type({
        'application-consistent-snapshot-enabled?': type('boolean').describe(
          'Template with support for Application Consistent Snapshots',
        ),
        'maintainer?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template maintainer'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template description'),
        'ssh-key-enabled': type('boolean').describe('Enable SSH key-based login'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template name'),
        'default-user?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template default user'),
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Template size'),
        'password-enabled': type('boolean').describe('Enable password-based login'),
        'build?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template build'),
        checksum: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Template MD5 checksum'),
        'boot-mode?': type("'legacy' | 'uefi'").describe('Boot mode (default: legacy)'),
        url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Template source URL'),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Template version'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
