import { Elysia, t } from 'elysia'
import { StyleModel } from './model'

export const style = new Elysia().get('/style/:style_id', ({ params }) => { throw new Error('Not implemented') }, {
  params: StyleModel.get_style_jsonParams,
  response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
  detail: { tags: ['crate::srv'], operationId: 'get_style_json' },
})
