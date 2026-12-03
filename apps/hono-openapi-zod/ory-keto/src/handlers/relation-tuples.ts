import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(250n)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        object: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        subject_id: z.string().exactOptional(),
        'subject_set.namespace': z.string().exactOptional(),
        'subject_set.object': z.string().exactOptional(),
        'subject_set.relation': z.string().exactOptional(),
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
      z.object({ 'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional() }),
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
      z.object({
        namespace: z.string().exactOptional(),
        object: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        subject_id: z.string().exactOptional(),
        'subject_set.namespace': z.string().exactOptional(),
        'subject_set.object': z.string().exactOptional(),
        'subject_set.relation': z.string().exactOptional(),
        'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({ 'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional() }),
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
      z.object({
        namespace: z.string().exactOptional(),
        object: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        subject_id: z.string().exactOptional(),
        'subject_set.namespace': z.string().exactOptional(),
        'subject_set.object': z.string().exactOptional(),
        'subject_set.relation': z.string().exactOptional(),
        'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({ 'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional() }),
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
      z.object({
        namespace: z.string(),
        object: z.string(),
        relation: z.string(),
        'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
