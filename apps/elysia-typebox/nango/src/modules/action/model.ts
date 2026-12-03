import { t, type UnwrapSchema } from 'elysia'

export const ActionModel = {
  getActionByActionIdParams: t.Object({ actionId: t.String() }),
  getActionByActionIdResponse200: t.Object(
    {
      'your-properties': t.Optional(
        t.String({
          example: 'The data returned by the action',
          description: 'The data returned by the action',
        }),
      ),
    },
    { description: 'The data returned by the action' },
  ),
  getActionByActionIdResponse404: t.Object({
    error: t.Optional(
      t.Object({ message: t.Optional(t.String({ example: 'Action not completed yet' })) }),
    ),
  }),
  getActionByActionIdResponse500: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(t.String()),
        code: t.Optional(t.String()),
        payload: t.Optional(t.Object({})),
      }),
    ),
  }),
  postActionTriggerHeaders: t.Object({
    'connection-id': t.String(),
    'provider-config-key': t.String(),
    'x-async': t.Optional(t.Boolean()),
    'x-max-retries': t.Optional(t.Integer({ minimum: 0, maximum: 5, default: 0 })),
  }),
  postActionTriggerBody: t.Object({
    action_name: t.String({ description: 'The name of the action to trigger.' }),
    input: t.Optional(
      t.Object({}, { description: "The necessary input for your action's 'exec' function." }),
    ),
  }),
  postActionTriggerResponse200: t.Union([
    t.Object(
      {
        'your-properties': t.Optional(
          t.Object(
            {},
            {
              example: 'The data returned by the action',
              description: 'The data returned by the action',
            },
          ),
        ),
      },
      {
        description:
          'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
      },
    ),
    t.Object(
      {
        statusUrl: t.String({
          example: '/action/35f461d4-e681-4957-ab14-c0ae1609431d',
          description: 'URL to poll for the action result',
        }),
        id: t.String({
          example: '35f461d4-e681-4957-ab14-c0ae1609431d',
          description: 'Unique identifier for the asynchronous action',
        }),
      },
      {
        description:
          'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
      },
    ),
  ]),
  postActionTriggerResponse400: t.Object({ message: t.Optional(t.String()) }),
  postActionTriggerResponse424: t.Object({
    error: t.Object({
      message: t.String(),
      code: t.String(),
      payload: t.Object({}),
      upstream: t.Optional(
        t.Object({
          status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          headers: t.Optional(t.Object({ 'content-type': t.Optional(t.String()) })),
          body: t.Optional(t.Object({})),
        }),
      ),
    }),
  }),
  postActionTriggerResponse500: t.Object({
    error: t.Object({ message: t.String(), code: t.String(), payload: t.Object({}) }),
  }),
} as const

export type ActionModel = { [k in keyof typeof ActionModel]: UnwrapSchema<(typeof ActionModel)[k]> }
