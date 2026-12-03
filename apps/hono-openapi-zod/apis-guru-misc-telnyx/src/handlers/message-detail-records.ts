import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DirectionSchema,
  MdrGetDetailResponseSchema,
  MdrMessageBodyResponseSchema,
  MessageStatusSchema,
  MessageTypeSchema,
  ProductSchema,
} from '../components'

export const messageDetailRecordsHandler = new Hono()
  .get(
    '/message_detail_records',
    describeRoute({
      description: 'Fetch all Mdr records ',
      operationId: 'getPaginatedMdrs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MdrGetDetailResponseSchema) } },
          description: 'Successful',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Fetch messaging detail records.',
      tags: ['MDR Search (Beta)'],
    }),
    validator(
      'query',
      z.object({
        start_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] }),
        end_date: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-07-01T00:00:00-06:00'] }),
        id: z
          .string()
          .meta({ description: 'Message uuid', examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] })
          .exactOptional(),
        direction: DirectionSchema.exactOptional(),
        outbound_profile_id: z
          .string()
          .meta({
            description:
              'Configured profile id. New profiles can be created and configured on Telnyx portal',
            examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'],
          })
          .exactOptional(),
        cld: z
          .string()
          .meta({ description: 'Destination number', examples: ['+15551237654'] })
          .exactOptional(),
        cli: z
          .string()
          .meta({ description: 'Origination number', examples: ['+15551237654'] })
          .exactOptional(),
        status: MessageStatusSchema.exactOptional(),
        message_type: MessageTypeSchema.exactOptional(),
        country_iso: z
          .string()
          .meta({ description: 'Destination number ISO country code', examples: ['US'] })
          .exactOptional(),
        error: z
          .string()
          .meta({ description: 'Reported error code', examples: ['40001'] })
          .exactOptional(),
        normalized_carrier: z
          .string()
          .meta({ description: 'Carrier', examples: ['Verizon'] })
          .exactOptional(),
        tag: z
          .string()
          .meta({ description: 'Specified tag', examples: ['Tag1'] })
          .exactOptional(),
        mcc: z
          .string()
          .meta({ description: 'Mobile country code', examples: ['204'] })
          .exactOptional(),
        mnc: z
          .string()
          .meta({ description: 'Mobile network code', examples: ['01'] })
          .exactOptional(),
        product: ProductSchema.exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            examples: ['created_at'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/message_detail_records/:id/message_body',
    describeRoute({
      description: 'Fetch Mdr message body ',
      operationId: 'getMdrMessageBody',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MdrMessageBodyResponseSchema) } },
          description: 'Successful',
        },
      },
      summary: 'Fetch message body by id.',
      tags: ['MDR Search (Beta)'],
    }),
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['ee5d9b20-15db-4b86-a5d7-9c32bfa7b47e'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
