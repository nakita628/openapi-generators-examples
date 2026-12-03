import { Elysia, t } from 'elysia'
import { PluginSchema, PluginListingSchema, TrelloIDSchema } from '../../components/schemas'
import { PluginsModel } from './model'

export const plugins = new Elysia()
  .model({ Plugin: PluginSchema, PluginListing: PluginListingSchema, TrelloID: TrelloIDSchema })
  .get('/plugins/:idPlugin', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.getPluginsIdParams,
    response: { 200: 'Plugin' },
    detail: {
      tags: [],
      summary: 'Get a Plugin',
      description: 'Get plugins',
      operationId: 'get-plugins-id',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .put('/plugins/:idPlugin', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.putPluginsIdParams,
    response: { 200: 'Plugin' },
    detail: {
      tags: [],
      summary: 'Update a Plugin',
      description: 'Update a Plugin',
      operationId: 'put-plugins-id',
      security: [{ OAuth2: ['read:organization:trello', 'write:organization:trello'] }],
    },
  })
  .post('/plugins/:idPlugin/listings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.postPluginsIdpluginListingParams,
    body: PluginsModel.postPluginsIdpluginListingBody,
    response: { 200: 'PluginListing' },
    detail: {
      tags: [],
      summary: 'Create a Listing for Plugin',
      description: 'Create a new listing for a given locale for your Power-Up',
      operationId: 'post-plugins-idplugin-listing',
      security: [{ OAuth2: ['write:organization:trello'] }],
    },
  })
  .get('/plugins/:idPlugin/compliance/memberPrivacy', ({ params }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.getPluginsIdComplianceMemberprivacyParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Get Plugin's Member privacy compliance",
      operationId: 'get-plugins-id-compliance-memberprivacy',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/plugins/:idPlugin/listings/:idListing', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PluginsModel.putPluginsIdpluginListingsIdlistingParams,
    body: PluginsModel.putPluginsIdpluginListingsIdlistingBody,
    response: { 200: 'PluginListing' },
    detail: {
      tags: [],
      summary: "Updating Plugin's Listing",
      description: 'Update an existing listing for your Power-Up',
      operationId: 'put-plugins-idplugin-listings-idlisting',
      security: [{ OAuth2: ['write:organization:trello'] }],
    },
  })
