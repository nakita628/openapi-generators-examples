import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatetagsModel } from './model'

export const actionCreatetags = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetagsModel.GET_CreateTagsQuery,
    headers: ActionCreatetagsModel.GET_CreateTagsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds or overwrites only the specified tags for the specified Amazon EC2 resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tag your Amazon EC2 resources</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. For more information about creating IAM policies that control users\' access to resources based on tags, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-iam-actions-resources.html">Supported resource-level permissions for Amazon EC2 API actions</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_CreateTags',
    },
  })
  .post('/#Action=CreateTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetagsModel.POST_CreateTagsQuery,
    headers: ActionCreatetagsModel.POST_CreateTagsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds or overwrites only the specified tags for the specified Amazon EC2 resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tag your Amazon EC2 resources</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. For more information about creating IAM policies that control users\' access to resources based on tags, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-iam-actions-resources.html">Supported resource-level permissions for Amazon EC2 API actions</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_CreateTags',
    },
  })
