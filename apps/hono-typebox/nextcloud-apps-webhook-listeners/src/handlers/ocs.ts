import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    tbValidator(
      'query',
      Type.Object({
        uri: Type.Optional(Type.Union([Type.String({ default: null }), Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks',
    tbValidator(
      'header',
      Type.Object({
        'ex-app-id': Type.Optional(Type.String()),
        'ocs-apirequest': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        httpMethod: Type.String({ description: 'HTTP method to use to contact the webhook' }),
        uri: Type.String({ description: 'Webhook URI endpoint' }),
        event: Type.String({ description: 'Event class name to listen to' }),
        eventFilter: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Object({}), {
              description: 'Mongo filter to apply to the serialized data to decide if firing',
            }),
            Type.Null(),
          ]),
        ),
        userIdFilter: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
            }),
            Type.Null(),
          ]),
        ),
        headers: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), { description: 'Array of headers to send' }),
            Type.Null(),
          ]),
        ),
        authMethod: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('none'), Type.Literal('header')], {
              description: 'Authentication method to use',
            }),
            Type.Null(),
          ]),
        ),
        authData: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Object({}), {
              description: 'Array of data for authentication',
            }),
            Type.Null(),
          ]),
        ),
        tokenNeeded: Type.Optional(
          Type.Union([
            Type.Object(
              {
                user_ids: Type.Optional(Type.Array(Type.String())),
                user_roles: Type.Optional(Type.Array(Type.String())),
              },
              {
                description:
                  'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
                default: null,
              },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ex-app-id': Type.Optional(Type.String()),
        'ocs-apirequest': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        httpMethod: Type.String({ description: 'HTTP method to use to contact the webhook' }),
        uri: Type.String({ description: 'Webhook URI endpoint' }),
        event: Type.String({ description: 'Event class name to listen to' }),
        eventFilter: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Object({}), {
              description: 'Mongo filter to apply to the serialized data to decide if firing',
            }),
            Type.Null(),
          ]),
        ),
        userIdFilter: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
            }),
            Type.Null(),
          ]),
        ),
        headers: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), { description: 'Array of headers to send' }),
            Type.Null(),
          ]),
        ),
        authMethod: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('none'), Type.Literal('header')], {
              description: 'Authentication method to use',
            }),
            Type.Null(),
          ]),
        ),
        authData: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Object({}), {
              description: 'Array of data for authentication',
            }),
            Type.Null(),
          ]),
        ),
        tokenNeeded: Type.Optional(
          Type.Union([
            Type.Object(
              {
                user_ids: Type.Optional(Type.Array(Type.String())),
                user_roles: Type.Optional(Type.Array(Type.String())),
              },
              {
                description:
                  'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
                default: null,
              },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/webhook_listeners/api/v1/webhooks/byappid/:appid',
    tbValidator('param', Type.Object({ appid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'ocs-apirequest': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
