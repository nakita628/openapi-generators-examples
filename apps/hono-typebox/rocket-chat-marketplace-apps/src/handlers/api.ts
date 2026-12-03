import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .post(
    '/api/apps/public/:app-id/incoming',
    tbValidator('param', Type.Object({ 'app-id': Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action: Type.String({
          description: 'The action can either be `handover` or `close-chat`. ',
        }),
        sessionId: Type.String({ description: 'The ID of the Rasa session.' }),
        actionData: Type.Optional(
          Type.Object({
            targetDepartment: Type.Optional(
              Type.String({ description: 'The targeted department.' }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        phoneNumbers: Type.Array(Type.String(), {
          description:
            'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
        }),
        connectedWhatsAppNo: Type.String({
          description:
            'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
        }),
        targetAgent: Type.Optional(
          Type.String({
            description:
              'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
          }),
        ),
        targetDepartment: Type.Optional(
          Type.String({
            description:
              'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
          }),
        ),
        template: Type.Object(
          {
            namespace: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            language: Type.Optional(
              Type.Object({
                code: Type.Optional(Type.String()),
                policy: Type.Optional(Type.String()),
              }),
            ),
            components: Type.Optional(
              Type.Array(
                Type.Object({
                  type: Type.Optional(Type.String()),
                  parameters: Type.Optional(
                    Type.Array(
                      Type.Object({
                        type: Type.Optional(Type.String()),
                        text: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
          {
            description:
              'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'form',
      Type.Object({
        url: Type.Optional(
          Type.String({ description: 'The app URL where the zip file is located.' }),
        ),
        app: Type.Optional(Type.String({ description: 'The zip file containing the app.' })),
        permissions: Type.Optional(
          Type.Array(Type.Object({ name: Type.Optional(Type.String()) }), {
            description:
              'An array of the [permissions](https://developer.rocket.chat/docs/app-permission-system) required for your app. This is required if permissions are defined in your `app.json` file.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/logs',
    tbValidator(
      'query',
      Type.Object({
        appId: Type.Optional(Type.String({ examples: ['4406213d-8624-4355-9641-29e65bf3e3bc'] })),
        logLevel: Type.Optional(Type.String({ examples: ['1'] })),
        method: Type.Optional(Type.String({ examples: ['app:construct'] })),
        startDate: Type.Optional(Type.String({ examples: ['2025-05-25T06:06:45.954Z'] })),
        endDate: Type.Optional(Type.String({ examples: ['2025-05-25T06:06:45.954Z'] })),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'The room Id of the room to update the jitsi timeout.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/marketplace',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/categories',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/installed',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/:appId',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ examples: ['d05142b1-60b6-4562-9940-86be9b548f43'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/apps/:appId',
    tbValidator(
      'param',
      Type.Object({ appId: Type.String({ examples: ['d05142b1-60b6-4562-9940-86be9b548f43'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
