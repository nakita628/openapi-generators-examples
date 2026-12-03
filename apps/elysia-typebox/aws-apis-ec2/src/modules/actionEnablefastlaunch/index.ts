import { Elysia, t } from 'elysia'
import { IntegerSchema, LaunchTemplateIdSchema, StringSchema } from '../../components/schemas'
import { ActionEnablefastlaunchModel } from './model'

export const actionEnablefastlaunch = new Elysia()
  .model({ Integer: IntegerSchema, LaunchTemplateId: LaunchTemplateIdSchema, String: StringSchema })
  .get('/#Action=EnableFastLaunch', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablefastlaunchModel.GET_EnableFastLaunchQuery,
    headers: ActionEnablefastlaunchModel.GET_EnableFastLaunchHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>When you enable faster launching for a Windows AMI, images are pre-provisioned, using snapshots to launch instances up to 65% faster. To create the optimized Windows image, Amazon EC2 launches an instance and runs through Sysprep steps, rebooting as required. Then it creates a set of reserved snapshots that are used for subsequent launches. The reserved snapshots are automatically replenished as they are used, depending on your settings for launch frequency.</p> <note> <p>To change these settings, you must own the AMI.</p> </note>',
      operationId: 'GET_EnableFastLaunch',
    },
  })
  .post('/#Action=EnableFastLaunch', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablefastlaunchModel.POST_EnableFastLaunchQuery,
    headers: ActionEnablefastlaunchModel.POST_EnableFastLaunchHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>When you enable faster launching for a Windows AMI, images are pre-provisioned, using snapshots to launch instances up to 65% faster. To create the optimized Windows image, Amazon EC2 launches an instance and runs through Sysprep steps, rebooting as required. Then it creates a set of reserved snapshots that are used for subsequent launches. The reserved snapshots are automatically replenished as they are used, depending on your settings for launch frequency.</p> <note> <p>To change these settings, you must own the AMI.</p> </note>',
      operationId: 'POST_EnableFastLaunch',
    },
  })
