import { Elysia, t } from 'elysia'
import { ActionDeletetopicModel } from './model'

export const actionDeletetopic = new Elysia()
  .get('/#Action=DeleteTopic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetopicModel.GET_DeleteTopicQuery,
    headers: ActionDeletetopicModel.GET_DeleteTopicHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error.',
      operationId: 'GET_DeleteTopic',
    },
  })
  .post('/#Action=DeleteTopic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletetopicModel.POST_DeleteTopicQuery,
    headers: ActionDeletetopicModel.POST_DeleteTopicHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error.',
      operationId: 'POST_DeleteTopic',
    },
  })
