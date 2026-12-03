import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const subscriptionHandler = new Hono()
  .get(
    '/subscription/status/get',
    describeRoute({
      description:
        'Use the endpoint below to get the subscription state of a user in a subscription group. The response from this endpoint will include the external ID and either subscribed, unsubscribed, or unknown for the specific subscription group requested in the API call. This can be used to update the subscription group state in subsequent API calls or to be displayed on a hosted web page.\n\n> *Either `external_id` or `email` are required.\n\n## Response\n\nAll successful responses will return `subscribed`, `unsubscribed`, or `unknown` depending on status and user history with the subscription group.\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n  "status": {\n    "1": "Unsubscribed",\n    "2": "Subscribed"\n  },\n  "message": "success"\n}\n```',
      operationId: "listUser'sSubscriptionGroupStatusSms",
      responses: { '200': { description: '' } },
      summary: "List User's  Subscription Group Status - SMS",
      tags: ['Subscription Groups', 'SMS'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subscription_group_id: Type.Optional(
            Type.String({ examples: ['{{subscription_group_id}}'] }),
          ),
          external_id: Type.Optional(Type.String({ examples: ['{{external_identifier}}'] })),
          phone: Type.Optional(Type.String({ examples: ['+11112223333'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription/user/status',
    describeRoute({
      description:
        'Use the endpoint below to list and get the subscription groups of a certain user.\n\n> If there are multiple users (multiple external ids) who share the same email address, all users will be returned as a separate user (even if they have the same email address or subscription group).',
      operationId: "listUser'sSubscriptionGroupSms",
      responses: { '200': { description: '' } },
      summary: "List User's Subscription Group - SMS",
      tags: ['Subscription Groups', 'SMS'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.Optional(Type.String({ examples: ['{{external_id}}'] })),
          limit: Type.Optional(Type.String({ examples: ['100'] })),
          offset: Type.Optional(Type.String({ examples: ['1'] })),
          phone: Type.Optional(Type.String({ examples: ['+11112223333'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
