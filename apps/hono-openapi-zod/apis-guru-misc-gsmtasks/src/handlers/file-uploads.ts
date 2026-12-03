import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BlankEnumSchema,
  PaginatedS3FileUploadListSchema,
  S3FileUploadSchema,
  SourceEnumSchema,
} from '../components'

export const fileUploadsHandler = new Hono()
  .get(
    '/file_uploads/',
    describeRoute({
      operationId: 'file_uploads_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedS3FileUploadListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedS3FileUploadListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['file_uploads'],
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
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        source: z.enum(['web', 'mobile', 'integration']).exactOptional(),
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
    '/file_uploads/',
    describeRoute({
      operationId: 'file_uploads_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(S3FileUploadSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(S3FileUploadSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['file_uploads'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', S3FileUploadSchema),
    validator(
      'form',
      z
        .object({
          created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
          created_by: z.url().meta({ readOnly: true }),
          file: z.url().meta({ readOnly: true }),
          file_name: z.string().max(100).meta({ writeOnly: true }),
          file_type: z.string().max(100).meta({ writeOnly: true }),
          id: z.uuid().meta({ readOnly: true }),
          s3_signature: z.preprocess(
            (val) => (val === 'null' ? null : val),
            z.record(z.string(), z.any()).nullable().meta({ readOnly: true }),
          ),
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
          updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
          url: z.url().meta({ readOnly: true }),
        })
        .meta({
          description:
            'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_uploads/:id/',
    describeRoute({
      operationId: 'file_uploads_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(S3FileUploadSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(S3FileUploadSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['file_uploads'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
