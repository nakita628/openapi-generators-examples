import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .post(
    '/api/apps/public/:app-id/incoming',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'app-id': Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String.annotate({
            description: 'The action can either be `handover` or `close-chat`. ',
          }),
          sessionId: Schema.String.annotate({ description: 'The ID of the Rasa session.' }),
          actionData: Schema.optionalKey(
            Schema.Struct({
              targetDepartment: Schema.optionalKey(
                Schema.String.annotate({ description: 'The targeted department.' }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps/public/:appId/templateMessage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phoneNumbers: Schema.Array(Schema.String).annotate({
            description:
              'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from <a href="https://developers.facebook.com/docs/whatsapp/on-premises/reference/contacts" target="_blank">here</a>.',
          }),
          connectedWhatsAppNo: Schema.String.annotate({
            description:
              'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
          }),
          targetAgent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
            }),
          ),
          targetDepartment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
            }),
          ),
          template: Schema.Struct({
            namespace: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            language: Schema.optionalKey(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                policy: Schema.optionalKey(Schema.String),
              }),
            ),
            components: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  parameters: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        text: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          }).annotate({
            description:
              'Provide the details of the template message you want to send. The structure of the template object may differ depending on the template defined within your WhatsApp provider account. For further clarification, refer to the official guide on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#api-endpoint" target="_blank">sending template messages via API in Rocket.Chat</a>. The example template object provided here is based on the configuration outlined in the official guide for the <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#whatsapp-cloud" target="_blank">WhatsApp Cloud App</a>.\n\nIf your template message includes parameters, make sure to replace all of them with the appropriate information before sending. Failure to do so may lead to an error.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apps',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The app URL where the zip file is located.' }),
          ),
          app: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'The zip file containing the app.' }),
          ),
          permissions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
              ),
            ).annotate({
              description:
                'An array of the [permissions](https://developer.rocket.chat/docs/app-permission-system) required for your app. This is required if permissions are defined in your `app.json` file.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['4406213d-8624-4355-9641-29e65bf3e3bc'],
            }),
          ),
          logLevel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          method: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['app:construct'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-05-25T06:06:45.954Z'] }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/video-conference/jitsi.update-timeout',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'The room Id of the room to update the jitsi timeout.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/marketplace',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/categories',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/installed',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/apps/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.annotate({
            jsonSchemaExamples: ['d05142b1-60b6-4562-9940-86be9b548f43'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/apps/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.annotate({
            jsonSchemaExamples: ['d05142b1-60b6-4562-9940-86be9b548f43'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
