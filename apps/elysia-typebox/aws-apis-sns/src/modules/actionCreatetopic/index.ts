import { Elysia, t } from 'elysia'
import {
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  AttributeValueSchema,
} from '../../components/schemas'
import { ActionCreatetopicModel } from './model'

export const actionCreatetopic = new Elysia()
  .model({
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    AttributeValue: AttributeValueSchema,
  })
  .get('/#Action=CreateTopic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetopicModel.GET_CreateTopicQuery,
    headers: ActionCreatetopicModel.GET_CreateTopicHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-create-topic.html">Creating an Amazon SNS topic</a> in the <i>Amazon SNS Developer Guide</i>. This action is idempotent, so if the requester already owns a topic with the specified name, that topic\'s ARN is returned without creating a new topic.',
      operationId: 'GET_CreateTopic',
    },
  })
  .post('/#Action=CreateTopic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetopicModel.POST_CreateTopicQuery,
    headers: ActionCreatetopicModel.POST_CreateTopicHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-create-topic.html">Creating an Amazon SNS topic</a> in the <i>Amazon SNS Developer Guide</i>. This action is idempotent, so if the requester already owns a topic with the specified name, that topic\'s ARN is returned without creating a new topic.',
      operationId: 'POST_CreateTopic',
    },
  })
