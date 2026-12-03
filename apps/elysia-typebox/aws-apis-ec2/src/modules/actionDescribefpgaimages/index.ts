import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribefpgaimagesModel } from './model'

export const actionDescribefpgaimages = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeFpgaImages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefpgaimagesModel.GET_DescribeFpgaImagesQuery,
    headers: ActionDescribefpgaimagesModel.GET_DescribeFpgaImagesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the Amazon FPGA Images (AFIs) available to you. These include public AFIs, private AFIs that you own, and AFIs owned by other Amazon Web Services accounts for which you have load permissions.',
      operationId: 'GET_DescribeFpgaImages',
    },
  })
  .post('/#Action=DescribeFpgaImages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefpgaimagesModel.POST_DescribeFpgaImagesQuery,
    headers: ActionDescribefpgaimagesModel.POST_DescribeFpgaImagesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the Amazon FPGA Images (AFIs) available to you. These include public AFIs, private AFIs that you own, and AFIs owned by other Amazon Web Services accounts for which you have load permissions.',
      operationId: 'POST_DescribeFpgaImages',
    },
  })
