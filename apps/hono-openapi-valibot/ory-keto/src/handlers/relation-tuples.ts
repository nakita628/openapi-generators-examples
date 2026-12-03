import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '250',
        ),
        page_token: v.optional(v.string()),
        namespace: v.optional(v.string()),
        object: v.optional(v.string()),
        relation: v.optional(v.string()),
        subject_id: v.optional(v.string()),
        'subject_set.namespace': v.optional(v.string()),
        'subject_set.object': v.optional(v.string()),
        'subject_set.relation': v.optional(v.string()),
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
      v.partial(
        v.object({
          'max-depth': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          namespace: v.string(),
          object: v.string(),
          relation: v.string(),
          subject_id: v.string(),
          'subject_set.namespace': v.string(),
          'subject_set.object': v.string(),
          'subject_set.relation': v.string(),
          'max-depth': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          'max-depth': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          namespace: v.string(),
          object: v.string(),
          relation: v.string(),
          subject_id: v.string(),
          'subject_set.namespace': v.string(),
          'subject_set.object': v.string(),
          'subject_set.relation': v.string(),
          'max-depth': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          'max-depth': v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
      v.object({
        namespace: v.string(),
        object: v.string(),
        relation: v.string(),
        'max-depth': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
