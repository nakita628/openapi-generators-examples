import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsInsightsHandler = new Hono().post(
  '/documents.insights',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the document.' }),
      startDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Start of the insights window (inclusive). Defaults to 30 days ago.' })
        .exactOptional(),
      endDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'End of the insights window (inclusive). Defaults to today.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
