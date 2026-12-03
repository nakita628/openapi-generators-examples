import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const putFilesFilenameHandler = defineHandler({ param: v.object({ filename: v.string() }) })
