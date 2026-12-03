import { Elysia, t } from 'elysia'
import { EntityAnnotationResultSchema, SpanSchema, TokenSchema } from '../../components/schemas'
import { NlpModel } from './model'

export const nlp = new Elysia()
  .model({
    EntityAnnotationResult: EntityAnnotationResultSchema,
    Span: SpanSchema,
    Token: TokenSchema,
  })
  .get('/nlp/annotate', ({ query }) => { throw new Error('Not implemented') }, {
    query: NlpModel.get_annotateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['nlp/annotate'],
      summary: 'Annotate a given text using SciGraph annotator',
      operationId: 'get_annotate',
    },
  })
  .post('/nlp/annotate', ({ query }) => { throw new Error('Not implemented') }, {
    query: NlpModel.post_annotateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['nlp/annotate'],
      summary: 'Annotate a given text using SciGraph annotator',
      operationId: 'post_annotate',
    },
  })
  .get('/nlp/annotate/entities', ({ query }) => { throw new Error('Not implemented') }, {
    query: NlpModel.get_annotate_entitiesQuery,
    response: { 200: 'EntityAnnotationResult' },
    detail: {
      tags: ['nlp/annotate'],
      summary:
        'Annotate a given content using SciGraph annotator and get all entities from content',
      operationId: 'get_annotate_entities',
    },
  })
  .post('/nlp/annotate/entities', ({ query }) => { throw new Error('Not implemented') }, {
    query: NlpModel.post_annotate_entitiesQuery,
    response: { 200: 'EntityAnnotationResult' },
    detail: {
      tags: ['nlp/annotate'],
      summary:
        'Annotate a given content using SciGraph annotator and get all entities from content',
      operationId: 'post_annotate_entities',
    },
  })
