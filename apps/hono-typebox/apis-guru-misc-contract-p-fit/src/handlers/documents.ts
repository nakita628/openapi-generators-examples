import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'form',
      Type.Object({
        experimental: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        file: Type.String({ description: 'File to process' }),
        inbox_id: Type.Optional(
          Type.String({ description: 'Inbox to use. Default to the **invoice** inbox' }),
        ),
        key_value_flag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/documents/custom_output', tbValidator('json', CustomOutputPostSchema), (c) => { throw new Error('Not implemented') })
  .post('/documents/enrich', tbValidator('json', EnrichmentModelPostSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/documents/file_query/:data_type',
    tbValidator(
      'param',
      Type.Object({ data_type: Type.Optional(Type.String({ default: 'document' })) }),
    ),
    tbValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/query/:query_type',
    tbValidator('param', Type.Object({ query_type: Type.String() })),
    tbValidator('json', AggregationPipelinePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:document_id',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        how: Type.Optional(Type.Union([Type.Literal('FULL'), Type.Literal('SOURCE_FILES')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/compare_versions',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator('json', VersionCompareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/custom_output',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/feedback',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator('json', VersionPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/last_version',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
        is_evaluated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/original_file',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page/:page_range',
    tbValidator('param', Type.Object({ page_range: Type.String(), document_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page_thumbnail/:page_range',
    tbValidator('param', Type.Object({ document_id: Type.String(), page_range: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/process_table_annotation',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator('json', TableAnnotationPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/reprocess',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String({ default: 'reprocessed' })),
        reviewer: Type.Optional(
          Type.Union([Type.Literal('Human'), Type.Literal('Machine')], { default: 'Machine' }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/reverse/:page_range',
    tbValidator('param', Type.Object({ page_range: Type.String(), document_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/status_data',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', StatusDataPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/text',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/workflow',
    tbValidator('param', Type.Object({ document_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:inbox_id',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        experimental: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        file: Type.String({ description: 'File to process' }),
        key_value_flag: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sync: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/copy_inbox',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/move_inbox',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator('json', DocumentIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
