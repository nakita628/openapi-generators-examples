import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreateusagelimitModel } from './model'

export const actionCreateusagelimit = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateUsageLimit', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateusagelimitModel.GET_CreateUsageLimitQuery,
    headers: ActionCreateusagelimitModel.GET_CreateUsageLimitHeaders,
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
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      operationId: 'GET_CreateUsageLimit',
    },
  })
  .post('/#Action=CreateUsageLimit', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateusagelimitModel.POST_CreateUsageLimitQuery,
    headers: ActionCreateusagelimitModel.POST_CreateUsageLimitHeaders,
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
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      operationId: 'POST_CreateUsageLimit',
    },
  })
