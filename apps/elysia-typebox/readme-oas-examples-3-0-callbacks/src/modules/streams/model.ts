import { t, type UnwrapSchema } from 'elysia'

export const StreamsModel = {
  postStreamsQuery: t.Object({
    callbackUrl: t.String({ format: 'uri', example: 'https://tonys-server.com' }),
  }),
  postStreamsResponse201: t.Object(
    {
      subscriptionId: t.String({
        example: '2531329f-fb09-4ef7-887e-84e648214436',
        description: 'this unique identifier allows management of the subscription',
      }),
    },
    { description: 'subscription information' },
  ),
} as const

export type StreamsModel = {
  [k in keyof typeof StreamsModel]: UnwrapSchema<(typeof StreamsModel)[k]>
}
