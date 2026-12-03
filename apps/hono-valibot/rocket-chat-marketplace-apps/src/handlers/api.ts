import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .post(
    '/api/apps/public/:app-id/incoming',
    sValidator('param', v.object({ 'app-id': v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        action: v.pipe(
          v.string(),
          v.description('The action can either be `handover` or `close-chat`. '),
        ),
        sessionId: v.pipe(v.string(), v.description('The ID of the Rasa session.')),
        actionData: v.optional(
          v.partial(
            v.object({
              targetDepartment: v.pipe(v.string(), v.description('The targeted department.')),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'json',
      v.object({
        phoneNumbers: v.pipe(
          v.array(v.string()),
          v.description(
            'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          ),
        ),
        connectedWhatsAppNo: v.pipe(
          v.string(),
          v.description(
            'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          ),
        ),
        targetAgent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
            ),
          ),
        ),
        targetDepartment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
            ),
          ),
        ),
        template: v.pipe(
          v.partial(
            v.object({
              namespace: v.string(),
              name: v.string(),
              language: v.partial(v.object({ code: v.string(), policy: v.string() })),
              components: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    parameters: v.array(
                      v.partial(v.object({ type: v.string(), text: v.string() })),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description(
            'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({
          url: v.pipe(v.string(), v.description('The app URL where the zip file is located.')),
          app: v.pipe(v.file(), v.description('The zip file containing the app.')),
          permissions: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.partial(v.object({ name: v.string() }))),
            ),
            v.description(
              'An array of the [permissions](https://developer.rocket.chat/docs/app-permission-system) required for your app. This is required if permissions are defined in your `app.json` file.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/logs',
    sValidator(
      'query',
      v.partial(
        v.object({
          appId: v.pipe(
            v.string(),
            v.metadata({ examples: ['4406213d-8624-4355-9641-29e65bf3e3bc'] }),
          ),
          logLevel: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          method: v.pipe(v.string(), v.metadata({ examples: ['app:construct'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [50] }),
          ),
          count: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The room Id of the room to update the jitsi timeout.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/marketplace',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/categories',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/installed',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/:appId',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
          v.string(),
          v.metadata({ examples: ['d05142b1-60b6-4562-9940-86be9b548f43'] }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/apps/:appId',
    sValidator(
      'param',
      v.object({
        appId: v.pipe(
          v.string(),
          v.metadata({ examples: ['d05142b1-60b6-4562-9940-86be9b548f43'] }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
