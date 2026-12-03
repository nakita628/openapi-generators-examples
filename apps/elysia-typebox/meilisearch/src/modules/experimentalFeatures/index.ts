import { Elysia } from 'elysia'
import {
  CodeSchema,
  ErrorTypeSchema,
  ResponseErrorSchema,
  RuntimeTogglableFeaturesSchema,
} from '../../components/schemas'
import { ExperimentalFeaturesModel } from './model'

export const experimentalFeatures = new Elysia()
  .model({
    Code: CodeSchema,
    ErrorType: ErrorTypeSchema,
    ResponseError: ResponseErrorSchema,
    RuntimeTogglableFeatures: RuntimeTogglableFeaturesSchema,
  })
  .get('/experimental-features', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RuntimeTogglableFeatures', 401: 'ResponseError' },
    detail: {
      tags: ['Experimental features'],
      summary: 'Get all experimental features',
      description:
        'Get a list of all experimental features that can be activated via the /experimental-features route and whether or not they are currently activated.',
      operationId: 'get_features',
      security: [{ Bearer: ['experimental_features.get', 'experimental_features.*', '*'] }],
    },
  })
  .patch('/experimental-features', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RuntimeTogglableFeatures', 401: 'ResponseError' },
    detail: {
      tags: ['Experimental features'],
      summary: 'Configure experimental features',
      description: 'Activate or deactivate experimental features.',
      operationId: 'patch_features',
      security: [{ Bearer: ['experimental_features.update', 'experimental_features.*', '*'] }],
    },
  })
