import { Elysia, t } from 'elysia'
import {
  PropagateAtLaunchSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  XmlStringSchema,
} from '../../components/schemas'
import { ActionCreateorupdatetagsModel } from './model'

export const actionCreateorupdatetags = new Elysia()
  .model({
    PropagateAtLaunch: PropagateAtLaunchSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    XmlString: XmlStringSchema,
  })
  .get('/#Action=CreateOrUpdateTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateorupdatetagsModel.GET_CreateOrUpdateTagsQuery,
    headers: ActionCreateorupdatetagsModel.GET_CreateOrUpdateTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates tags for the specified Auto Scaling group.</p> <p>When you specify a tag with a key that already exists, the operation overwrites the previous tag definition, and you do not get an error message.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_CreateOrUpdateTags',
    },
  })
  .post('/#Action=CreateOrUpdateTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateorupdatetagsModel.POST_CreateOrUpdateTagsQuery,
    headers: ActionCreateorupdatetagsModel.POST_CreateOrUpdateTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates or updates tags for the specified Auto Scaling group.</p> <p>When you specify a tag with a key that already exists, the operation overwrites the previous tag definition, and you do not get an error message.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-tagging.html">Tag Auto Scaling groups and instances</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_CreateOrUpdateTags',
    },
  })
