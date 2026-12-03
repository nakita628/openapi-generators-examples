import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateAnEventSubscriptionParametersSchema,
  UpdateAnEventSubscriptionParametersSchema,
} from '../components'

export const eventSubscriptionsHandler = new Hono()
  .get(
    '/event_subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/event_subscriptions',
    sValidator('json', Schema.toStandardSchemaV1(CreateAnEventSubscriptionParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_subscriptions/:event_subscription_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_subscription_id: Schema.String.annotate({
            description: 'The identifier of the Event Subscription.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/event_subscriptions/:event_subscription_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_subscription_id: Schema.String.annotate({
            description: 'The identifier of the Event Subscription.',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAnEventSubscriptionParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
