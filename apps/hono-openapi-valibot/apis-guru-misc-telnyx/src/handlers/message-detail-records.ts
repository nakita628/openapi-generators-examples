import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
        end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Message uuid'),
            v.metadata({ examples: ['e093fbe0-5bde-11eb-ae93-0242ac130002'] }),
          ),
        ),
        direction: v.optional(DirectionSchema),
        outbound_profile_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Configured profile id. New profiles can be created and configured on Telnyx portal',
            ),
            v.metadata({ examples: ['30ef55db-c4a2-4c4a-9804-a68077973d07'] }),
          ),
        ),
        cld: v.optional(
          v.pipe(
            v.string(),
            v.description('Destination number'),
            v.metadata({ examples: ['+15551237654'] }),
          ),
        ),
        cli: v.optional(
          v.pipe(
            v.string(),
            v.description('Origination number'),
            v.metadata({ examples: ['+15551237654'] }),
          ),
        ),
        status: v.optional(MessageStatusSchema),
        message_type: v.optional(MessageTypeSchema),
        country_iso: v.optional(
          v.pipe(
            v.string(),
            v.description('Destination number ISO country code'),
            v.metadata({ examples: ['US'] }),
          ),
        ),
        error: v.optional(
          v.pipe(
            v.string(),
            v.description('Reported error code'),
            v.metadata({ examples: ['40001'] }),
          ),
        ),
        normalized_carrier: v.optional(
          v.pipe(v.string(), v.description('Carrier'), v.metadata({ examples: ['Verizon'] })),
        ),
        tag: v.optional(
          v.pipe(v.string(), v.description('Specified tag'), v.metadata({ examples: ['Tag1'] })),
        ),
        mcc: v.optional(
          v.pipe(
            v.string(),
            v.description('Mobile country code'),
            v.metadata({ examples: ['204'] }),
          ),
        ),
        mnc: v.optional(
          v.pipe(
            v.string(),
            v.description('Mobile network code'),
            v.metadata({ examples: ['01'] }),
          ),
        ),
        product: v.optional(ProductSchema),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              "Field used to order the data. If no field is specified, default value is 'created_at'",
            ),
            v.metadata({ examples: ['created_at'] }),
          ),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['ee5d9b20-15db-4b86-a5d7-9c32bfa7b47e'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
