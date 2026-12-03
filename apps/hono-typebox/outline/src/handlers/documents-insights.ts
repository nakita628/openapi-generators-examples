import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsInsightsHandler = new Hono().post(
  '/documents.insights',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the document.' }),
      startDate: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'Start of the insights window (inclusive). Defaults to 30 days ago.',
        }),
      ),
      endDate: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'End of the insights window (inclusive). Defaults to today.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
