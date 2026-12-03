import { Elysia, t } from 'elysia'
import { ActionListimagesinrecyclebinModel } from './model'

export const actionListimagesinrecyclebin = new Elysia()
  .get('/#Action=ListImagesInRecycleBin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListimagesinrecyclebinModel.GET_ListImagesInRecycleBinQuery,
    headers: ActionListimagesinrecyclebinModel.GET_ListImagesInRecycleBinHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists one or more AMIs that are currently in the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin.html">Recycle Bin</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'GET_ListImagesInRecycleBin',
    },
  })
  .post('/#Action=ListImagesInRecycleBin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListimagesinrecyclebinModel.POST_ListImagesInRecycleBinQuery,
    headers: ActionListimagesinrecyclebinModel.POST_ListImagesInRecycleBinHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Lists one or more AMIs that are currently in the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin.html">Recycle Bin</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'POST_ListImagesInRecycleBin',
    },
  })
