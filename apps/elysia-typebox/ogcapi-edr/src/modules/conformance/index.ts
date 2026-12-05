import { Elysia } from 'elysia'
import { ConformanceModel } from './model'

export const conformance = new Elysia().get('/conformance', () => { throw new Error('Not implemented') }, {
  response: { 200: ConformanceModel.getRequirementsClassesResponse200 },
  detail: {
    tags: ['Capabilities'],
    summary: 'Information about standards that this API conforms to',
    description:
      'List all requirements classes specified in a standard that the server conforms to',
    operationId: 'getRequirementsClasses',
  },
})
