import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getNamesHandler = defineHandler({ response: v.array(v.string()) })
