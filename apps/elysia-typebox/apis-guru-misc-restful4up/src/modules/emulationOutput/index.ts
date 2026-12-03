import { Elysia, t } from 'elysia'
import { EmulationOutputModel } from './model'

export const emulationOutput = new Elysia().post('/emulation-output', ({ body }) => { throw new Error('Not implemented') }, {
  body: EmulationOutputModel.emulationOutputBody,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    description: 'try to get the emulation output after unpacking the file',
    operationId: 'emulationOutput',
  },
})
