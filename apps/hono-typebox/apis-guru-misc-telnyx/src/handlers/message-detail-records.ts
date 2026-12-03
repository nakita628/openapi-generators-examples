import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  DirectionSchema,
  MessageStatusSchema,
  MessageTypeSchema,
  ProductSchema,
} from '../components'

export const messageDetailRecordsHandler = new Hono()
  .get(
    '/message_detail_records',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
        end_date: Type.String({ format: 'date-time', examples: ['2020-07-01T00:00:00-06:00'] }),
        id: Type.Optional(
          Type.String({
            description: 'Message uuid',
            examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'],
          }),
        ),
        direction: Type.Optional(DirectionSchema),
        outbound_profile_id: Type.Optional(
          Type.String({
            description:
              'Configured profile id. New profiles can be created and configured on Telnyx portal',
            examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'],
          }),
        ),
        cld: Type.Optional(
          Type.String({ description: 'Destination number', examples: ['+15551237654'] }),
        ),
        cli: Type.Optional(
          Type.String({ description: 'Origination number', examples: ['+15551237654'] }),
        ),
        status: Type.Optional(MessageStatusSchema),
        message_type: Type.Optional(MessageTypeSchema),
        country_iso: Type.Optional(
          Type.String({ description: 'Destination number ISO country code', examples: ['US'] }),
        ),
        error: Type.Optional(
          Type.String({ description: 'Reported error code', examples: ['40001'] }),
        ),
        normalized_carrier: Type.Optional(
          Type.String({ description: 'Carrier', examples: ['Verizon'] }),
        ),
        tag: Type.Optional(Type.String({ description: 'Specified tag', examples: ['Tag1'] })),
        mcc: Type.Optional(Type.String({ description: 'Mobile country code', examples: ['204'] })),
        mnc: Type.Optional(Type.String({ description: 'Mobile network code', examples: ['01'] })),
        product: Type.Optional(ProductSchema),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Array(Type.String(), {
            description:
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            examples: ['created_at'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/message_detail_records/:id/message_body',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['ee5d9b20-15db-4b86-a5d7-9c32bfa7b47e'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
