import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  ChannelSubscriptionsSchema,
  CommunicationChannelsSchema,
  CommunicationTypesSchema,
  ConsumerCreateSchema,
} from '../components'

export const consumersHandler = new Hono()
  .get(
    '/consumers/:tenant',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailAddress: Schema.String,
          accountType: Schema.Literal('registered').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('registered')),
          ),
          count: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConsumerCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:tenant/me/communication-preferences/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, type: CommunicationTypesSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/consumers/:tenant/me/communication-preferences/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, type: CommunicationTypesSchema }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChannelSubscriptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          type: CommunicationTypesSchema,
          channel: CommunicationChannelsSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          type: CommunicationTypesSchema,
          channel: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
