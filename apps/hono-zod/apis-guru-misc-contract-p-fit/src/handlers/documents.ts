import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AggregationPipelinePostSchema,
  CustomOutputPostSchema,
  DocumentIdsSchema,
  EnrichmentModelPostSchema,
  StatusDataPostSchema,
  TableAnnotationPostSchema,
  VersionCompareSchema,
  VersionPostSchema,
} from '../components'

export const documentsHandler = new Hono()
  .post(
    '/documents/',
    sValidator(
      'form',
      z.object({
        experimental: z
          .stringbool()
          .meta({ description: 'Use the experimental processing workflow' })
          .exactOptional(),
        file: z.file().meta({ description: 'File to process' }),
        inbox_id: z
          .string()
          .meta({ description: 'Inbox to use. Default to the **invoice** inbox' })
          .exactOptional(),
        key_value_flag: z
          .stringbool()
          .default(true)
          .meta({
            description: 'If true the result will only contains mapping of prediction = value',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/documents/custom_output', sValidator('json', CustomOutputPostSchema), (c) => { throw new Error('Not implemented') })
  .post('/documents/enrich', sValidator('json', EnrichmentModelPostSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/documents/file_query/:data_type',
    sValidator('param', z.object({ data_type: z.string().default('document') })),
    sValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/query/:query_type',
    sValidator('param', z.object({ query_type: z.string() })),
    sValidator('json', AggregationPipelinePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id',
    sValidator('param', z.object({ document_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:document_id',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator('query', z.object({ how: z.enum(['FULL', 'SOURCE_FILES']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/compare_versions',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator('json', VersionCompareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/custom_output',
    sValidator('param', z.object({ document_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/feedback',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator('json', VersionPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/last_version',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        source: z.string().exactOptional(),
        is_evaluated: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/original_file',
    sValidator('param', z.object({ document_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page/:page_range',
    sValidator('param', z.object({ page_range: z.string(), document_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page_thumbnail/:page_range',
    sValidator('param', z.object({ document_id: z.string(), page_range: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/process_table_annotation',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator('json', TableAnnotationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/reprocess',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().default('reprocessed').exactOptional(),
        reviewer: z.enum(['Human', 'Machine']).default('Machine').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/reverse/:page_range',
    sValidator('param', z.object({ page_range: z.string(), document_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/status_data',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', StatusDataPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/text',
    sValidator('param', z.object({ document_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/workflow',
    sValidator('param', z.object({ document_id: z.string() })),
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:inbox_id',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
      'form',
      z.object({
        experimental: z
          .stringbool()
          .meta({ description: 'Use the experimental processing workflow' })
          .exactOptional(),
        file: z.file().meta({ description: 'File to process' }),
        key_value_flag: z
          .stringbool()
          .default(false)
          .meta({
            description: 'If true the result will only contains mapping of prediction = value',
          })
          .exactOptional(),
        sync: z
          .stringbool()
          .default(true)
          .meta({ description: 'Flag enable sync or async processing' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/copy_inbox',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/move_inbox',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
