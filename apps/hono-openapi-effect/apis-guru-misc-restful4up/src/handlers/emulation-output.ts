import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema } from '../components'

export const emulationOutputHandler = new Hono().post(
  '/emulation-output',
  describeRoute({
    description: 'try to get the emulation output after unpacking the file',
    operationId: 'emulationOutput',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Struct({ output: Schema.Array(Schema.String) })),
            ),
          },
        },
        description: 'emulation output after unpacking the file',
      },
      '400': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
        description: 'request error',
      },
      '500': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
        description: 'server error',
      },
    },
  }),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({ file: Schema.instanceOf(File).annotate({ description: 'file' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
