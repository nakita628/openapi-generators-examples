import { Elysia, t } from 'elysia'
import { ActionDisablefastlaunchModel } from './model'

export const actionDisablefastlaunch = new Elysia()
  .get('/#Action=DisableFastLaunch', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablefastlaunchModel.GET_DisableFastLaunchQuery,
    headers: ActionDisablefastlaunchModel.GET_DisableFastLaunchHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Discontinue faster launching for a Windows AMI, and clean up existing pre-provisioned snapshots. When you disable faster launching, the AMI uses the standard launch process for each instance. All pre-provisioned snapshots must be removed before you can enable faster launching again.</p> <note> <p>To change these settings, you must own the AMI.</p> </note>',
      operationId: 'GET_DisableFastLaunch',
    },
  })
  .post('/#Action=DisableFastLaunch', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablefastlaunchModel.POST_DisableFastLaunchQuery,
    headers: ActionDisablefastlaunchModel.POST_DisableFastLaunchHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Discontinue faster launching for a Windows AMI, and clean up existing pre-provisioned snapshots. When you disable faster launching, the AMI uses the standard launch process for each instance. All pre-provisioned snapshots must be removed before you can enable faster launching again.</p> <note> <p>To change these settings, you must own the AMI.</p> </note>',
      operationId: 'POST_DisableFastLaunch',
    },
  })
