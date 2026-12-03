import { Elysia, t } from 'elysia'
import { ActionDeletefpgaimageModel } from './model'

export const actionDeletefpgaimage = new Elysia()
  .get('/#Action=DeleteFpgaImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletefpgaimageModel.GET_DeleteFpgaImageQuery,
    headers: ActionDeletefpgaimageModel.GET_DeleteFpgaImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Amazon FPGA Image (AFI).',
      operationId: 'GET_DeleteFpgaImage',
    },
  })
  .post('/#Action=DeleteFpgaImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletefpgaimageModel.POST_DeleteFpgaImageQuery,
    headers: ActionDeletefpgaimageModel.POST_DeleteFpgaImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Amazon FPGA Image (AFI).',
      operationId: 'POST_DeleteFpgaImage',
    },
  })
