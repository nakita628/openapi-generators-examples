import { Elysia, t } from 'elysia'
import { ErrorSchemaSchema } from '../../components/schemas'
import { SamlModel } from './model'

export const saml = new Elysia()
  .model({ ErrorSchema: ErrorSchemaSchema })
  .get('/saml/metadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: SamlModel.getSamlMetadataQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['saml'],
      summary: 'Returns the SAML 2.0 Metadata XML.',
      description:
        'The metadata XML can be downloaded or used for the SAML 2.0 Metadata URL discovery mechanism. This URL is the SAML 2.0 EntityID of the Service Provider implemented by this server.\n',
      operationId: 'getSamlMetadata',
      security: [{ APIKeyAuth: [] }],
    },
  })
  .post('/saml/acs', ({ query }) => { throw new Error('Not implemented') }, {
    query: SamlModel.postSamlAcsQuery,
    response: { 302: t.Void(), 400: 'ErrorSchema', 429: SamlModel.postSamlAcsResponse429 },
    detail: {
      tags: ['saml'],
      summary: 'SAML 2.0 Assertion Consumer Service (ACS) endpoint.',
      description:
        'Implements the SAML 2.0 Assertion Consumer Service (ACS) endpoint supporting the POST and Artifact bindings.\n',
      operationId: 'postSamlAcs',
    },
  })
