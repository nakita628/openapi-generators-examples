import { Elysia } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .get('/v1/inline_script_tags.json', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getInlineScriptTagsResponse200 },
    detail: {
      tags: ['inline_script'],
      summary: 'インラインスクリプトタグの取得',
      operationId: 'getInlineScriptTags',
      security: [{ OAuth2: ['read_inline_script_tags'] }],
    },
  })
  .post('/v1/inline_script_tags.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createInlineScriptTagBody,
    response: { 201: V1Model.createInlineScriptTagResponse201 },
    detail: {
      tags: ['inline_script'],
      summary: 'インラインスクリプトタグの登録',
      operationId: 'createInlineScriptTag',
      security: [{ OAuth2: ['write_inline_script_tags'] }],
    },
  })
  .get('/v1/script_tags.json', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getScriptTagsResponse200 },
    detail: {
      tags: ['script(deprecated)'],
      summary: 'スクリプトタグの取得',
      operationId: 'getScriptTags',
      security: [{ OAuth2: ['read_script_tags'] }],
    },
  })
  .post('/v1/script_tags.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createScriptTagBody,
    response: { 200: V1Model.createScriptTagResponse200 },
    detail: {
      tags: ['script(deprecated)'],
      summary: 'スクリプトタグの作成',
      operationId: 'createScriptTag',
      security: [{ OAuth2: ['write_script_tags'] }],
    },
  })
