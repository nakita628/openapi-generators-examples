import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'experimental?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Use the experimental processing workflow'),
        file: type('File').describe('File to process'),
        'inbox_id?': type('string').describe('Inbox to use. Default to the **invoice** inbox'),
        'key_value_flag?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true the result will only contains mapping of prediction = value'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/documents/custom_output', sValidator('json', CustomOutputPostSchema), (c) => { throw new Error('Not implemented') })
  .post('/documents/enrich', sValidator('json', EnrichmentModelPostSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/documents/file_query/:data_type',
    sValidator('param', type({ data_type: 'string' })),
    sValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/query/:query_type',
    sValidator('param', type({ query_type: 'string' })),
    sValidator('json', AggregationPipelinePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/documents/:document_id', sValidator('param', type({ document_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/documents/:document_id',
    sValidator('param', type({ document_id: 'string' })),
    sValidator('query', type({ 'how?': "'FULL' | 'SOURCE_FILES'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/compare_versions',
    sValidator('param', type({ document_id: 'string' })),
    sValidator('json', VersionCompareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/custom_output',
    sValidator('param', type({ document_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/feedback',
    sValidator('param', type({ document_id: 'string' })),
    sValidator('json', VersionPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/last_version',
    sValidator('param', type({ document_id: 'string' })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'source?': 'string',
        'is_evaluated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/original_file',
    sValidator('param', type({ document_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page/:page_range',
    sValidator('param', type({ page_range: 'string', document_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page_thumbnail/:page_range',
    sValidator('param', type({ document_id: 'string', page_range: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/process_table_annotation',
    sValidator('param', type({ document_id: 'string' })),
    sValidator('json', TableAnnotationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/reprocess',
    sValidator('param', type({ document_id: 'string' })),
    sValidator('query', type({ 'name?': 'string', 'reviewer?': "'Human' | 'Machine'" })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/reverse/:page_range',
    sValidator('param', type({ page_range: 'string', document_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/status_data',
    sValidator('param', type({ document_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', StatusDataPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/text',
    sValidator('param', type({ document_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/workflow',
    sValidator('param', type({ document_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:inbox_id',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator(
      'form',
      type({
        'experimental?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Use the experimental processing workflow'),
        file: type('File').describe('File to process'),
        'key_value_flag?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true the result will only contains mapping of prediction = value'),
        'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Flag enable sync or async processing'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/copy_inbox',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/move_inbox',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
