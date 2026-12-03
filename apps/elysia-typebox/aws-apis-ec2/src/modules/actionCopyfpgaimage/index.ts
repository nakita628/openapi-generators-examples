import { Elysia, t } from 'elysia'
import { ActionCopyfpgaimageModel } from './model'

export const actionCopyfpgaimage = new Elysia()
  .get('/#Action=CopyFpgaImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopyfpgaimageModel.GET_CopyFpgaImageQuery,
    headers: ActionCopyfpgaimageModel.GET_CopyFpgaImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Copies the specified Amazon FPGA Image (AFI) to the current Region.',
      operationId: 'GET_CopyFpgaImage',
    },
  })
  .post('/#Action=CopyFpgaImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCopyfpgaimageModel.POST_CopyFpgaImageQuery,
    headers: ActionCopyfpgaimageModel.POST_CopyFpgaImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Copies the specified Amazon FPGA Image (AFI) to the current Region.',
      operationId: 'POST_CopyFpgaImage',
    },
  })
