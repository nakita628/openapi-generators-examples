import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postMultipleTypesMultipleExamplesHandler = defineHandler({
  json: z.object({
    'string (format: date)': z.iso.date().exactOptional(),
    'string (format: date-time)': z.iso.datetime({ offset: true }).exactOptional(),
    'string (format: string)': z.string().exactOptional(),
  }),
})

export const postMultipleTypesSingleExampleHandler = defineHandler({
  json: z.object({
    'string (format: date)': z.iso.date().exactOptional(),
    'string (format: date-time)': z.iso.datetime({ offset: true }).exactOptional(),
    'string (format: string)': z.string().exactOptional(),
  }),
})

export const getSingleTypeMultipleExamplesHandler = defineHandler({})

export const getSingleTypeSingleExampleHandler = defineHandler({})
