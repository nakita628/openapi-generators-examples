import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsAnswerQuestionHandler = new Hono().post(
  '/documents.answerQuestion',
  sValidator(
    'json',
    z.object({
      query: z
        .string()
        .meta({ examples: ['What is our holiday policy?'] })
        .exactOptional(),
      userId: z
        .uuid()
        .meta({
          description:
            'Any documents that have not been edited by the user identifier will be filtered out',
        })
        .exactOptional(),
      collectionId: z.uuid().meta({ description: 'A collection to search within' }).exactOptional(),
      documentId: z.uuid().meta({ description: 'A document to search within' }).exactOptional(),
      statusFilter: z
        .enum(['draft', 'archived', 'published'])
        .meta({
          description: 'Any documents that are not in the specified status will be filtered out',
        })
        .exactOptional(),
      dateFilter: z
        .enum(['day', 'week', 'month', 'year'])
        .meta({
          description:
            'Any documents that have not been updated within the specified period will be filtered out',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
