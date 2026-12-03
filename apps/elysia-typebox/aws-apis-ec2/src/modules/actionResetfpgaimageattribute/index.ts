import { Elysia, t } from 'elysia'
import { ActionResetfpgaimageattributeModel } from './model'

export const actionResetfpgaimageattribute = new Elysia()
  .get('/#Action=ResetFpgaImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetfpgaimageattributeModel.GET_ResetFpgaImageAttributeQuery,
    headers: ActionResetfpgaimageattributeModel.GET_ResetFpgaImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute.',
      operationId: 'GET_ResetFpgaImageAttribute',
    },
  })
  .post('/#Action=ResetFpgaImageAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetfpgaimageattributeModel.POST_ResetFpgaImageAttributeQuery,
    headers: ActionResetfpgaimageattributeModel.POST_ResetFpgaImageAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute.',
      operationId: 'POST_ResetFpgaImageAttribute',
    },
  })
