import { Elysia, t } from 'elysia'
import { SamlModel } from './model'

export const saml = new Elysia().post('/saml/test_metadata', ({ body }) => { throw new Error('Not implemented') }, {
  body: SamlModel.testMetadataBody,
  response: { 200: t.Void() },
  detail: { tags: ['setting'], summary: 'test metadata', operationId: 'testMetadata' },
})
