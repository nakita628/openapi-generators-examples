import { Elysia, t } from 'elysia'
import { PortainerTagSchema, TagsTagCreatePayloadSchema } from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({ PortainerTag: PortainerTagSchema, TagsTagCreatePayload: TagsTagCreatePayloadSchema })
  .get('/tags', () => { throw new Error('Not implemented') }, {
    response: { 200: TagsModel.TagListResponse200, 500: t.Void() },
    detail: {
      tags: ['tags'],
      summary: 'List tags',
      description: 'List tags.\n**Access policy**: authenticated',
      operationId: 'TagList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagsTagCreatePayload',
    response: { 200: 'PortainerTag', 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['tags'],
      summary: 'Create a new tag',
      description: 'Create a new tag.\n**Access policy**: administrator',
      operationId: 'TagCreate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/tags/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.TagDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['tags'],
      summary: 'Remove a tag',
      description: 'Remove a tag.\n**Access policy**: administrator',
      operationId: 'TagDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
