import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsAnswerQuestionHandler = new Hono().post(
  '/documents.answerQuestion',
  tbValidator(
    'json',
    Type.Object({
      query: Type.Optional(Type.String({ examples: ['What is our holiday policy?'] })),
      userId: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'Any documents that have not been edited by the user identifier will be filtered out',
        }),
      ),
      collectionId: Type.Optional(
        Type.String({ format: 'uuid', description: 'A collection to search within' }),
      ),
      documentId: Type.Optional(
        Type.String({ format: 'uuid', description: 'A document to search within' }),
      ),
      statusFilter: Type.Optional(
        Type.Union([Type.Literal('draft'), Type.Literal('archived'), Type.Literal('published')], {
          description: 'Any documents that are not in the specified status will be filtered out',
        }),
      ),
      dateFilter: Type.Optional(
        Type.Union(
          [Type.Literal('day'), Type.Literal('week'), Type.Literal('month'), Type.Literal('year')],
          {
            description:
              'Any documents that have not been updated within the specified period will be filtered out',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
