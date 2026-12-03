import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getNamesHandler = defineHandler({ response: z.array(z.string()) })
