import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .post(
    '/api/apps/public/:app-id/incoming',
    sValidator('param', type({ 'app-id': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        action: type('string').describe('The action can either be `handover` or `close-chat`. '),
        sessionId: type('string').describe('The ID of the Rasa session.'),
        'actionData?': type({
          'targetDepartment?': type('string').describe('The targeted department.'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
      'json',
      type({
        phoneNumbers: type('string[]').describe(
          'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
        ),
        connectedWhatsAppNo: type('string').describe(
          'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
        ),
        'targetAgent?': type('string').describe(
          'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
        ),
        'targetDepartment?': type('string').describe(
          'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
        ),
        template: type({
          'namespace?': 'string',
          'name?': 'string',
          'language?': type({ 'code?': 'string', 'policy?': 'string' }),
          'components?': type(
            type({
              'type?': 'string',
              'parameters?': type(type({ 'type?': 'string', 'text?': 'string' })).array(),
            }),
          ).array(),
        }).describe(
          'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'form',
      type({
        'url?': type('string').describe('The app URL where the zip file is located.'),
        'app?': type('File').describe('The zip file containing the app.'),
        'permissions?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({ 'name?': 'string' })).array(),
          )
          .describe(
            'An array of the [permissions](https://developer.rocket.chat/docs/app-permission-system) required for your app. This is required if permissions are defined in your `app.json` file.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/logs',
    sValidator(
      'query',
      type({
        'appId?': 'string',
        'logLevel?': 'string',
        'method?': 'string',
        'startDate?': 'string',
        'endDate?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The room Id of the room to update the jitsi timeout.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/marketplace',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/categories',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/installed',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/:appId',
    sValidator('param', type({ appId: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/apps/:appId',
    sValidator('param', type({ appId: 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
