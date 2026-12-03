import { Elysia, t } from 'elysia'
import { ActionRestoreimagefromrecyclebinModel } from './model'

export const actionRestoreimagefromrecyclebin = new Elysia()
  .get('/#Action=RestoreImageFromRecycleBin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoreimagefromrecyclebinModel.GET_RestoreImageFromRecycleBinQuery,
    headers: ActionRestoreimagefromrecyclebinModel.GET_RestoreImageFromRecycleBinHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Restores an AMI from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin.html">Recycle Bin</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'GET_RestoreImageFromRecycleBin',
    },
  })
  .post('/#Action=RestoreImageFromRecycleBin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoreimagefromrecyclebinModel.POST_RestoreImageFromRecycleBinQuery,
    headers: ActionRestoreimagefromrecyclebinModel.POST_RestoreImageFromRecycleBinHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Restores an AMI from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin.html">Recycle Bin</a> in the <i>Amazon EC2 User Guide</i>.',
      operationId: 'POST_RestoreImageFromRecycleBin',
    },
  })
