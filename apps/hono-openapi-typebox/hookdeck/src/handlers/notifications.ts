import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TopicsValueSchema, ToggleWebhookNotificationsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const notificationsHandler = new Hono().put(
  '/notifications/webhooks',
  describeRoute({
    operationId: 'toggleWebhookNotifications',
    summary: 'Toggle webhook notifications for the project',
    description: '',
    tags: ['Notifications'],
    responses: {
      '200': {
        description: 'Toggle operation status response',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ToggleWebhookNotificationsSchema)),
          },
        },
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({ description: 'Enable or disable webhook notifications on the project' }),
          ),
          topics: Type.Optional(
            Type.Array(TopicsValueSchema, {
              description: 'List of topics to send notifications for',
            }),
          ),
          source_id: Type.Optional(
            Type.String({ description: 'The Hookdeck Source to send the webhook to' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
