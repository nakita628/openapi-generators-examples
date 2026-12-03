import { Elysia } from 'elysia'
import {
  PinterestLibErrorSchema,
  RelatedTermsSchema,
  RelatedTermsRelatedTermsListItemsSchema,
  TermsSuggestedResponseSchema,
} from '../../components/schemas'
import { TermsModel } from './model'

export const terms = new Elysia()
  .model({
    PinterestLibError: PinterestLibErrorSchema,
    RelatedTerms: RelatedTermsSchema,
    RelatedTermsRelatedTermsListItems: RelatedTermsRelatedTermsListItemsSchema,
    TermsSuggestedResponse: TermsSuggestedResponseSchema,
  })
  .get('/terms/related', ({ query }) => { throw new Error('Not implemented') }, {
    query: TermsModel.termsRelatedListQuery,
    response: {
      200: 'RelatedTerms',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['terms'],
      summary: 'List related terms',
      description:
        "Get a list of terms logically related to each input term.\n\nExample: the term 'workout' would list related terms like 'one song workout', 'yoga workout', 'workout motivation', etc.",
      operationId: 'terms_related/list',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
  .get('/terms/suggested', ({ query }) => { throw new Error('Not implemented') }, {
    query: TermsModel.termsSuggestedListQuery,
    response: {
      200: 'TermsSuggestedResponse',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['terms'],
      summary: 'List suggested terms',
      description:
        "Get popular search terms that begin with your input term.\n\nExample: 'sport' would return popular terms like 'sports bar' and 'sportswear', but not 'motor sports' since the phrase does not begin with the given term.",
      operationId: 'terms_suggested/list',
      security: [{ pinterest_oauth2: ['ads:read'] }],
    },
  })
