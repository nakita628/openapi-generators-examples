import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postOpinionsHandler = defineHandler({ json: v.string() })
