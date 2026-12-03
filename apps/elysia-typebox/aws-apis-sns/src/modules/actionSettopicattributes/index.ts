import { Elysia, t } from 'elysia'
import { ActionSettopicattributesModel } from './model'

export const actionSettopicattributes = new Elysia()
  .get('/#Action=SetTopicAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSettopicattributesModel.GET_SetTopicAttributesQuery,
    headers: ActionSettopicattributesModel.GET_SetTopicAttributesHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Allows a topic owner to set an attribute of the topic to a new value.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>',
      operationId: 'GET_SetTopicAttributes',
    },
  })
  .post('/#Action=SetTopicAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSettopicattributesModel.POST_SetTopicAttributesQuery,
    headers: ActionSettopicattributesModel.POST_SetTopicAttributesHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Allows a topic owner to set an attribute of the topic to a new value.</p> <note> <p>To remove the ability to change topic permissions, you must deny permissions to the <code>AddPermission</code>, <code>RemovePermission</code>, and <code>SetTopicAttributes</code> actions in your IAM policy.</p> </note>',
      operationId: 'POST_SetTopicAttributes',
    },
  })
