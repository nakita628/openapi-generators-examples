import { Elysia, t } from 'elysia'
import { BooleanSchema, InstanceTagKeySetSchema, StringSchema } from '../../components/schemas'
import { ActionDeregisterinstanceeventnotificationattributesModel } from './model'

export const actionDeregisterinstanceeventnotificationattributes = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InstanceTagKeySet: InstanceTagKeySetSchema,
    String: StringSchema,
  })
  .get('/#Action=DeregisterInstanceEventNotificationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeregisterinstanceeventnotificationattributesModel.GET_DeregisterInstanceEventNotificationAttributesQuery,
    headers:
      ActionDeregisterinstanceeventnotificationattributesModel.GET_DeregisterInstanceEventNotificationAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deregisters tag keys to prevent tags that have the specified tag keys from being included in scheduled event notifications for resources in the Region.',
      operationId: 'GET_DeregisterInstanceEventNotificationAttributes',
    },
  })
  .post('/#Action=DeregisterInstanceEventNotificationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeregisterinstanceeventnotificationattributesModel.POST_DeregisterInstanceEventNotificationAttributesQuery,
    headers:
      ActionDeregisterinstanceeventnotificationattributesModel.POST_DeregisterInstanceEventNotificationAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Deregisters tag keys to prevent tags that have the specified tag keys from being included in scheduled event notifications for resources in the Region.',
      operationId: 'POST_DeregisterInstanceEventNotificationAttributes',
    },
  })
