import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CardDisputeSchema,
  CardDisputeListSchema,
  CreateACardDisputeParametersSchema,
  ErrorSchema,
} from '../components'

export const cardDisputesHandler = new Hono()
  .get(
    '/card_disputes',
    describeRoute({
      operationId: 'list_card_disputes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardDisputeListSchema) } },
          description: 'Card Dispute List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Card Disputes',
    }),
    validator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        'created_at.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'status.in': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending_reviewing', 'accepted', 'rejected'])),
          )
          .meta({
            description:
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/card_disputes',
    describeRoute({
      operationId: 'create_a_card_dispute',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardDisputeSchema) } },
          description: 'Card Dispute',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a Card Dispute',
    }),
    validator('json', CreateACardDisputeParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/card_disputes/:card_dispute_id',
    describeRoute({
      operationId: 'retrieve_a_card_dispute',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardDisputeSchema) } },
          description: 'Card Dispute',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Card Dispute',
    }),
    validator(
      'param',
      z.object({
        card_dispute_id: z.string().meta({ description: 'The identifier of the Card Dispute.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
