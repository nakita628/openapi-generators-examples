import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionDeletetagsModel } from './model'

export const actionDeletetags = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=DeleteTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetagsModel.GET_DeleteTagsQuery,
    headers: ActionDeletetagsModel.GET_DeleteTagsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified set of tags from the specified set of resources.</p> <p>To list the current tags, use <a>DescribeTags</a>. For more information about tags, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tag your Amazon EC2 resources</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_DeleteTags',
    },
  })
  .post('/#Action=DeleteTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetagsModel.POST_DeleteTagsQuery,
    headers: ActionDeletetagsModel.POST_DeleteTagsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified set of tags from the specified set of resources.</p> <p>To list the current tags, use <a>DescribeTags</a>. For more information about tags, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tag your Amazon EC2 resources</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_DeleteTags',
    },
  })
