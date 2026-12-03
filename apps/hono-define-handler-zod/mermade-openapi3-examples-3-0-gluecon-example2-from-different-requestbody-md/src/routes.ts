import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postOpinionsHandler = defineHandler({ json: z.string() })
