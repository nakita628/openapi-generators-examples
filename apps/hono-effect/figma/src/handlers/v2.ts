import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { WebhookV2EventSchema, WebhookV2StatusSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/teams/:team_id/folders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/folders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/files',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_data: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/meta',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(Schema.String),
          context_id: Schema.optionalKey(Schema.String),
          plan_api_id: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type: WebhookV2EventSchema,
          team_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
              jsonSchemaDeprecated: true,
            }),
          ),
          context: Schema.String.annotate({
            description: 'Context to create the webhook for. Must be "team", "project", or "file".',
          }),
          context_id: Schema.String.annotate({
            description: 'The id of the context you want to receive updates about.',
          }),
          endpoint: Schema.String.annotate({
            description:
              'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
          }),
          passcode: Schema.String.annotate({
            description:
              'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
          }),
          status: Schema.optionalKey(
            WebhookV2StatusSchema.annotate({
              description: 'State of the webhook, including any error state it may be in',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User provided description or name for the webhook. Max length 150 characters.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            event_type: WebhookV2EventSchema,
            endpoint: Schema.String.annotate({
              description:
                'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
            }),
            passcode: Schema.String.annotate({
              description:
                'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
            }),
            status: Schema.optionalKey(
              WebhookV2StatusSchema.annotate({
                description: 'State of the webhook, including any error state it may be in',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'User provided description or name for the webhook. Max length 150 characters.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => ['team_id'].every((key) => Object.hasOwn(input, key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhook_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:team_id/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhook_id/requests',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
