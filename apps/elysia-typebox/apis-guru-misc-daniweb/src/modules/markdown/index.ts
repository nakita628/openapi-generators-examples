import { Elysia } from 'elysia'
import {
  EndpointGetMarkdownEmoticonsSchema,
  EndpointPostMarkdownSchema,
} from '../../components/schemas'
import { MarkdownModel } from './model'

export const markdown = new Elysia()
  .model({
    EndpointGetMarkdownEmoticons: EndpointGetMarkdownEmoticonsSchema,
    EndpointPostMarkdown: EndpointPostMarkdownSchema,
  })
  .post('/markdown', ({ body }) => { throw new Error('Not implemented') }, {
    body: MarkdownModel.postMarkdownBody,
    response: { 200: 'EndpointPostMarkdown' },
    detail: {
      tags: ['markdown'],
      operationId: 'postMarkdown',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/markdown/emoticons', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EndpointGetMarkdownEmoticons' },
    detail: {
      tags: ['markdown'],
      operationId: 'getMarkdownEmoticons',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
