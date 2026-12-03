import { Elysia } from 'elysia'
import { ErrorSchema, FeaturesOutputBodySchema } from '../../components/schemas'
import { FeaturesModel } from './model'

export const features = new Elysia()
  .model({ Error: ErrorSchema, FeaturesOutputBody: FeaturesOutputBodySchema })
  .get('/features', () => { throw new Error('Not implemented') }, {
    response: { 200: 'FeaturesOutputBody', default: 'Error' },
    detail: { tags: ['features'], summary: 'Get features', operationId: 'get-features' },
  })
