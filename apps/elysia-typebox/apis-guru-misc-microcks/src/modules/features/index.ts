import { Elysia, t } from 'elysia'
import { FeaturesModel } from './model'

export const features = new Elysia().get('/features/config', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['config'],
    summary: 'Get features configuration',
    operationId: 'GetFeaturesConfiguration',
  },
})
