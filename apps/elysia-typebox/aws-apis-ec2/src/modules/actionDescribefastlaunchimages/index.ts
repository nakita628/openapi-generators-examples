import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribefastlaunchimagesModel } from './model'

export const actionDescribefastlaunchimages = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeFastLaunchImages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefastlaunchimagesModel.GET_DescribeFastLaunchImagesQuery,
    headers: ActionDescribefastlaunchimagesModel.GET_DescribeFastLaunchImagesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describe details for Windows AMIs that are configured for faster launching.',
      operationId: 'GET_DescribeFastLaunchImages',
    },
  })
  .post('/#Action=DescribeFastLaunchImages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefastlaunchimagesModel.POST_DescribeFastLaunchImagesQuery,
    headers: ActionDescribefastlaunchimagesModel.POST_DescribeFastLaunchImagesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describe details for Windows AMIs that are configured for faster launching.',
      operationId: 'POST_DescribeFastLaunchImages',
    },
  })
