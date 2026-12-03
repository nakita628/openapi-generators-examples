import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribebundletasksModel } from './model'

export const actionDescribebundletasks = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeBundleTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribebundletasksModel.GET_DescribeBundleTasksQuery,
    headers: ActionDescribebundletasksModel.GET_DescribeBundleTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified bundle tasks or all of your bundle tasks.</p> <note> <p>Completed bundle tasks are listed for only a limited time. If your bundle task is no longer in the list, you can still register an AMI from it. Just use <code>RegisterImage</code> with the Amazon S3 bucket name and image manifest name you provided to the bundle task.</p> </note>',
      operationId: 'GET_DescribeBundleTasks',
    },
  })
  .post('/#Action=DescribeBundleTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribebundletasksModel.POST_DescribeBundleTasksQuery,
    headers: ActionDescribebundletasksModel.POST_DescribeBundleTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified bundle tasks or all of your bundle tasks.</p> <note> <p>Completed bundle tasks are listed for only a limited time. If your bundle task is no longer in the list, you can still register an AMI from it. Just use <code>RegisterImage</code> with the Amazon S3 bucket name and image manifest name you provided to the bundle task.</p> </note>',
      operationId: 'POST_DescribeBundleTasks',
    },
  })
