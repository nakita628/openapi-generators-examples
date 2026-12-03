import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsAnswerQuestionHandler = new Hono().post(
  '/documents.answerQuestion',
  sValidator(
    'json',
    type({
      'query?': 'string',
      'userId?': type('string.uuid').describe(
        'Any documents that have not been edited by the user identifier will be filtered out',
      ),
      'collectionId?': type('string.uuid').describe('A collection to search within'),
      'documentId?': type('string.uuid').describe('A document to search within'),
      'statusFilter?': type("'draft' | 'archived' | 'published'").describe(
        'Any documents that are not in the specified status will be filtered out',
      ),
      'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
        'Any documents that have not been updated within the specified period will be filtered out',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
