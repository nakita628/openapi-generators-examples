import { Elysia } from 'elysia'
import { CommonIdSchema } from '../../components/schemas'
import { RenderModel } from './model'

export const render = new Elysia()
  .model({ CommonId: CommonIdSchema })
  .get('/_render/template', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RenderModel.renderSearchTemplate0Query,
    body: RenderModel.renderSearchTemplate0Body,
    response: { 200: RenderModel.renderSearchTemplate0Response200 },
    detail: {
      tags: [],
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      operationId: 'render_search_template.0',
    },
  })
  .post('/_render/template', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RenderModel.renderSearchTemplate1Query,
    body: RenderModel.renderSearchTemplate1Body,
    response: { 200: RenderModel.renderSearchTemplate1Response200 },
    detail: {
      tags: [],
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      operationId: 'render_search_template.1',
    },
  })
  .get('/_render/template/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RenderModel.renderSearchTemplate2Params,
    query: RenderModel.renderSearchTemplate2Query,
    body: RenderModel.renderSearchTemplate2Body,
    response: { 200: RenderModel.renderSearchTemplate2Response200 },
    detail: {
      tags: [],
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      operationId: 'render_search_template.2',
    },
  })
  .post('/_render/template/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RenderModel.renderSearchTemplate3Params,
    query: RenderModel.renderSearchTemplate3Query,
    body: RenderModel.renderSearchTemplate3Body,
    response: { 200: RenderModel.renderSearchTemplate3Response200 },
    detail: {
      tags: [],
      description: 'Allows to use the Mustache language to pre-render a search definition.',
      operationId: 'render_search_template.3',
    },
  })
