import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const putFilesFilenameHandler = defineHandler({ param: z.object({ filename: z.string() }) })
