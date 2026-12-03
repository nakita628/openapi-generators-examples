import { Elysia, t } from 'elysia'
import { SvgconvertModel } from './model'

export const svgconvert = new Elysia().post('/svgconvert', ({ body }) => { throw new Error('Not implemented') }, {
  body: SvgconvertModel.svgconvertBody,
  response: { 200: SvgconvertModel.svgconvertResponse200, 400: t.Void(), 415: t.Void() },
  detail: { tags: [], summary: 'converts pptx file to svg image', operationId: 'svgconvert' },
})
