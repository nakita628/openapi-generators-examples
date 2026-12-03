import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BatchCheckPermissionBodySchema,
  BatchCheckPermissionResultSchema,
  CheckPermissionResultSchema,
  ErrorGenericSchema,
  ExpandedPermissionTreeSchema,
  PostCheckPermissionBodySchema,
  PostCheckPermissionOrErrorBodySchema,
  RelationshipsSchema,
} from '../components'

export const relationTuplesHandler = new Hono()
  .get(
    '/relation-tuples',
    describeRoute({
      description:
        'Get all relationships that match the query. Only the namespace field is required.',
      operationId: 'getRelationships',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelationshipsSchema) } },
          description: 'relationships',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Query relationships',
      tags: ['relationship'],
    }),
    validator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'page_token?': 'string',
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/batch/check',
    describeRoute({
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'batchCheckPermission',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchCheckPermissionResultSchema) } },
          description: 'batchCheckPermissionResult',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Batch check permissions',
      tags: ['permission'],
    }),
    validator(
      'query',
      type({
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', BatchCheckPermissionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check',
    describeRoute({
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'checkPermissionOrError',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckPermissionResultSchema) } },
          description: 'checkPermissionResult',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        '403': {
          content: { 'application/json': { schema: resolver(CheckPermissionResultSchema) } },
          description: 'checkPermissionResult',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Check a permission',
      tags: ['permission'],
    }),
    validator(
      'query',
      type({
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check',
    describeRoute({
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'postCheckPermissionOrError',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckPermissionResultSchema) } },
          description: 'checkPermissionResult',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        '403': {
          content: { 'application/json': { schema: resolver(CheckPermissionResultSchema) } },
          description: 'checkPermissionResult',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Check a permission',
      tags: ['permission'],
    }),
    validator(
      'query',
      type({
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', PostCheckPermissionOrErrorBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check/openapi',
    describeRoute({
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'checkPermission',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckPermissionResultSchema) } },
          description: 'checkPermissionResult',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Check a permission',
      tags: ['permission'],
    }),
    validator(
      'query',
      type({
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check/openapi',
    describeRoute({
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'postCheckPermission',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckPermissionResultSchema) } },
          description: 'checkPermissionResult',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Check a permission',
      tags: ['permission'],
    }),
    validator(
      'query',
      type({
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', PostCheckPermissionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/expand',
    describeRoute({
      description: 'Use this endpoint to expand a relationship tuple into permissions.',
      operationId: 'expandPermissions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExpandedPermissionTreeSchema) } },
          description: 'expandedPermissionTree',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Expand a Relationship into permissions.',
      tags: ['permission'],
    }),
    validator(
      'query',
      type({
        namespace: 'string',
        object: 'string',
        relation: 'string',
        'max-depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
