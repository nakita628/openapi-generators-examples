import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BlankEnumSchema,
  DocumentSchema,
  DocumentDeleteActionSchema,
  PaginatedDocumentListSchema,
  SourceEnumSchema,
} from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents/',
    describeRoute({
      operationId: 'documents_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedDocumentListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedDocumentListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['documents'],
    }),
    validator(
      'query',
      z.object({
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        created_by: z.uuid().exactOptional(),
        created_by__in: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        filename__icontains: z.string().exactOptional(),
        filename__iexact: z.string().exactOptional(),
        filename__iregex: z.string().exactOptional(),
        filename__istartswith: z.string().exactOptional(),
        filename__search: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        mimetype: z.string().exactOptional(),
        order: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        source: z.enum(['web', 'mobile', 'integration']).exactOptional(),
        task: z.string().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/',
    describeRoute({
      operationId: 'documents_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(DocumentSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(DocumentSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['documents'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', DocumentSchema),
    validator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_by: z.url().meta({ readOnly: true }),
        description: z.string().exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        file: z.url().meta({ readOnly: true }),
        file_name: z.string().meta({ readOnly: true }),
        file_upload: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        mimetype: z.string().meta({ readOnly: true }),
        order: z.url().nullable().exactOptional(),
        source: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                SourceEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        task: z.url().nullable().exactOptional(),
        thumbnail: z.url().meta({ readOnly: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        visible_to_client: z.stringbool().exactOptional(),
        visible_to_worker: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/batch_delete/',
    describeRoute({
      description: 'Available from version 2.4.2',
      operationId: 'documents_batch_delete_create',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['documents'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', DocumentDeleteActionSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        documents: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.url()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:id/',
    describeRoute({
      operationId: 'documents_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(DocumentSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(DocumentSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['documents'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:id/',
    describeRoute({
      operationId: 'documents_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['documents'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
