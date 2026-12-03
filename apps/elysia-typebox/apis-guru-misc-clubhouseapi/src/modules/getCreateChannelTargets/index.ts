import { Elysia, t } from 'elysia'
import { GetCreateChannelTargetsModel } from './model'

export const getCreateChannelTargets = new Elysia().post(
  '/get_create_channel_targets',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: GetCreateChannelTargetsModel.postGet_create_channel_targetsBody,
    response: { 400: t.Void() },
    detail: {
      tags: [],
      summary: 'is fetched when you tap Create Room',
      operationId: 'postGet_create_channel_targets',
    },
  },
)
