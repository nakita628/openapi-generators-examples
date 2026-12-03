import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const emulationOutputHandler = new Hono().post(
  '/emulation-output',
  describeRoute({
    description: 'try to get the emulation output after unpacking the file',
    operationId: 'emulationOutput',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(z.object({ output: z.array(z.string()) })) } },
        description: 'emulation output after unpacking the file',
      },
      '400': {
        content: { '*/*': { schema: resolver(ErrorSchema) } },
        description: 'request error',
      },
      '500': { content: { '*/*': { schema: resolver(ErrorSchema) } }, description: 'server error' },
    },
  }),
  validator('form', z.object({ file: z.file().meta({ description: 'file' }) })),
  (c) => { throw new Error('Not implemented') },
)
