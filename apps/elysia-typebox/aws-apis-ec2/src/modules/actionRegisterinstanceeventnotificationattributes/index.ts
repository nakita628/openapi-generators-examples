import { Elysia, t } from 'elysia'
import { BooleanSchema, InstanceTagKeySetSchema, StringSchema } from '../../components/schemas'
import { ActionRegisterinstanceeventnotificationattributesModel } from './model'

export const actionRegisterinstanceeventnotificationattributes = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InstanceTagKeySet: InstanceTagKeySetSchema,
    String: StringSchema,
  })
  .get('/#Action=RegisterInstanceEventNotificationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRegisterinstanceeventnotificationattributesModel.GET_RegisterInstanceEventNotificationAttributesQuery,
    headers:
      ActionRegisterinstanceeventnotificationattributesModel.GET_RegisterInstanceEventNotificationAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Registers a set of tag keys to include in scheduled event notifications for your resources. </p> <p>To remove tags, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeregisterInstanceEventNotificationAttributes.html">DeregisterInstanceEventNotificationAttributes</a>.</p>',
      operationId: 'GET_RegisterInstanceEventNotificationAttributes',
    },
  })
  .post('/#Action=RegisterInstanceEventNotificationAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRegisterinstanceeventnotificationattributesModel.POST_RegisterInstanceEventNotificationAttributesQuery,
    headers:
      ActionRegisterinstanceeventnotificationattributesModel.POST_RegisterInstanceEventNotificationAttributesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Registers a set of tag keys to include in scheduled event notifications for your resources. </p> <p>To remove tags, use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DeregisterInstanceEventNotificationAttributes.html">DeregisterInstanceEventNotificationAttributes</a>.</p>',
      operationId: 'POST_RegisterInstanceEventNotificationAttributes',
    },
  })
