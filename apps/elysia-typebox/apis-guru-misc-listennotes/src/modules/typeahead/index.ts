import { Elysia, t } from 'elysia'
import {
  ExplicitFieldSchema,
  GenreSchema,
  ImageFieldSchema,
  PodcastIdFieldSchema,
  PodcastTitleHighlightedFieldSchema,
  PodcastTitleOriginalFieldSchema,
  PodcastTypeaheadResultSchema,
  PublisherHighlightedFieldSchema,
  PublisherOriginalFieldSchema,
  ThumbnailFieldSchema,
  TypeaheadResponseSchema,
} from '../../components/schemas'
import { TypeaheadModel } from './model'

export const typeahead = new Elysia()
  .model({
    ExplicitField: ExplicitFieldSchema,
    Genre: GenreSchema,
    ImageField: ImageFieldSchema,
    PodcastIdField: PodcastIdFieldSchema,
    PodcastTitleHighlightedField: PodcastTitleHighlightedFieldSchema,
    PodcastTitleOriginalField: PodcastTitleOriginalFieldSchema,
    PodcastTypeaheadResult: PodcastTypeaheadResultSchema,
    PublisherHighlightedField: PublisherHighlightedFieldSchema,
    PublisherOriginalField: PublisherOriginalFieldSchema,
    ThumbnailField: ThumbnailFieldSchema,
    TypeaheadResponse: TypeaheadResponseSchema,
  })
  .get('/typeahead', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TypeaheadModel.typeaheadQuery,
    headers: TypeaheadModel.typeaheadHeaders,
    response: {
      200: 'TypeaheadResponse',
      400: t.Void(),
      401: t.Void(),
      429: t.Void(),
      '5XX': t.Void(),
    },
    detail: {
      tags: ['Search API'],
      summary: 'Typeahead search',
      description: 'Suggest search terms, podcast genres, and podcasts.',
      operationId: 'typeahead',
    },
  })
