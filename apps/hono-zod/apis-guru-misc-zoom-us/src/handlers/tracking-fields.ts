import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const trackingFieldsHandler = new Hono()
  .get('/tracking_fields', (c) => { throw new Error('Not implemented') })
  .post(
    '/tracking_fields',
    sValidator(
      'json',
      z
        .object({
          field: z
            .string()
            .meta({ description: 'Label/ Name for the tracking field.' })
            .exactOptional(),
          recommended_values: z
            .array(z.string())
            .meta({ description: 'Array of recommended values' })
            .exactOptional(),
          required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
          visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
        })
        .meta({ description: 'Tracking Field' }),
    ),
    sValidator(
      'form',
      z
        .object({
          field: z
            .string()
            .meta({ description: 'Label/ Name for the tracking field.' })
            .exactOptional(),
          recommended_values: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Array of recommended values' })
            .exactOptional(),
          required: z.stringbool().meta({ description: 'Tracking Field Required' }).exactOptional(),
          visible: z.stringbool().meta({ description: 'Tracking Field Visible' }).exactOptional(),
        })
        .meta({ description: 'Tracking Field' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_fields/:fieldId',
    sValidator('param', z.object({ fieldId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tracking_fields/:fieldId',
    sValidator('param', z.object({ fieldId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tracking_fields/:fieldId',
    sValidator('param', z.object({ fieldId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          field: z
            .string()
            .meta({ description: 'Label/ Name for the tracking field.' })
            .exactOptional(),
          recommended_values: z
            .array(z.string())
            .meta({ description: 'Array of recommended values' })
            .exactOptional(),
          required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
          visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
        })
        .meta({ description: 'Tracking Field' }),
    ),
    sValidator(
      'form',
      z
        .object({
          field: z
            .string()
            .meta({ description: 'Label/ Name for the tracking field.' })
            .exactOptional(),
          recommended_values: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Array of recommended values' })
            .exactOptional(),
          required: z.stringbool().meta({ description: 'Tracking Field Required' }).exactOptional(),
          visible: z.stringbool().meta({ description: 'Tracking Field Visible' }).exactOptional(),
        })
        .meta({ description: 'Tracking Field' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
