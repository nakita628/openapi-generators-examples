import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        experimental: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Use the experimental processing workflow'),
          ),
        ),
        file: v.pipe(v.file(), v.description('File to process')),
        inbox_id: v.optional(
          v.pipe(v.string(), v.description('Inbox to use. Default to the **invoice** inbox')),
        ),
        key_value_flag: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('If true the result will only contains mapping of prediction = value'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/documents/custom_output', sValidator('json', CustomOutputPostSchema), (c) => { throw new Error('Not implemented') })
  .post('/documents/enrich', sValidator('json', EnrichmentModelPostSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/documents/file_query/:data_type',
    sValidator('param', v.object({ data_type: v.optional(v.string(), 'document') })),
    sValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/query/:query_type',
    sValidator('param', v.object({ query_type: v.string() })),
    sValidator('json', AggregationPipelinePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id',
    sValidator('param', v.object({ document_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:document_id',
    sValidator('param', v.object({ document_id: v.string() })),
    sValidator('query', v.partial(v.object({ how: v.picklist(['FULL', 'SOURCE_FILES']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/compare_versions',
    sValidator('param', v.object({ document_id: v.string() })),
    sValidator('json', VersionCompareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/custom_output',
    sValidator('param', v.object({ document_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/feedback',
    sValidator('param', v.object({ document_id: v.string() })),
    sValidator('json', VersionPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/last_version',
    sValidator('param', v.object({ document_id: v.string() })),
    sValidator(
      'query',
      v.object({
        name: v.optional(v.string()),
        source: v.optional(v.string()),
        is_evaluated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/original_file',
    sValidator('param', v.object({ document_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page/:page_range',
    sValidator('param', v.object({ page_range: v.string(), document_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page_thumbnail/:page_range',
    sValidator('param', v.object({ document_id: v.string(), page_range: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/process_table_annotation',
    sValidator('param', v.object({ document_id: v.string() })),
    sValidator('json', TableAnnotationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/reprocess',
    sValidator('param', v.object({ document_id: v.string() })),
    sValidator(
      'query',
      v.object({
        name: v.optional(v.string(), 'reprocessed'),
        reviewer: v.optional(v.picklist(['Human', 'Machine']), 'Machine'),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/reverse/:page_range',
    sValidator('param', v.object({ page_range: v.string(), document_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/status_data',
    sValidator('param', v.object({ document_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', StatusDataPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/text',
    sValidator('param', v.object({ document_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/workflow',
    sValidator('param', v.object({ document_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:inbox_id',
    sValidator('param', v.object({ inbox_id: v.string() })),
    sValidator(
      'form',
      v.object({
        experimental: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Use the experimental processing workflow'),
          ),
        ),
        file: v.pipe(v.file(), v.description('File to process')),
        key_value_flag: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('If true the result will only contains mapping of prediction = value'),
        ),
        sync: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Flag enable sync or async processing'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/copy_inbox',
    sValidator('param', v.object({ inbox_id: v.string() })),
    sValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/move_inbox',
    sValidator('param', v.object({ inbox_id: v.string() })),
    sValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
