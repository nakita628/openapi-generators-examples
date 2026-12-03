import { Elysia, t } from 'elysia'
import {
  PropagateAtLaunchSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  XmlStringSchema,
} from '../../components/schemas'
import { ActionDeletetagsModel } from './model'

export const actionDeletetags = new Elysia()
  .model({
    PropagateAtLaunch: PropagateAtLaunchSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    XmlString: XmlStringSchema,
  })
  .get('/#Action=DeleteTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetagsModel.GET_DeleteTagsQuery,
    headers: ActionDeletetagsModel.GET_DeleteTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: { tags: [], description: 'Deletes the specified tags.', operationId: 'GET_DeleteTags' },
  })
  .post('/#Action=DeleteTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetagsModel.POST_DeleteTagsQuery,
    headers: ActionDeletetagsModel.POST_DeleteTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified tags.',
      operationId: 'POST_DeleteTags',
    },
  })
