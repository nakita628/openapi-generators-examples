import { t, type UnwrapSchema } from 'elysia'

export const SessionsModel = {
  postSessionsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postSessionsBody: t.Object(
    {
      public: t.Object(
        {
          customSessionKeys: t.Object(
            {
              value: t.String({
                title: 'value',
                description: 'Order Configuration criteria',
                default: '',
              }),
            },
            {
              title: 'customSessionKeys',
              description: 'Contains every schema criteria. This is a serialized JSON object',
              default: { value: '{"state":"ES","orderType":"res"}' },
            },
          ),
        },
        { title: 'public', description: 'Object to register session criteria', default: {} },
      ),
    },
    { title: 'Request Body', description: '', default: {} },
  ),
  postSessionsResponse200: t.Unknown(),
} as const

export type SessionsModel = {
  [k in keyof typeof SessionsModel]: UnwrapSchema<(typeof SessionsModel)[k]>
}
