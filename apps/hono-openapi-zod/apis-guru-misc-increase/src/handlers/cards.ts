import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CardSchema,
  CardDetailsSchema,
  CardListSchema,
  CreateACardParametersSchema,
  ErrorSchema,
  UpdateACardParametersSchema,
} from '../components'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    describeRoute({
      operationId: 'list_cards',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardListSchema) } },
          description: 'Card List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Cards',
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
        account_id: z
          .string()
          .meta({ description: 'Filter Cards to ones belonging to the specified Account.' })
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards',
    describeRoute({
      operationId: 'create_a_card',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardSchema) } },
          description: 'Card',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a Card',
    }),
    validator('json', CreateACardParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:card_id',
    describeRoute({
      operationId: 'retrieve_a_card',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardSchema) } },
          description: 'Card',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Card',
    }),
    validator(
      'param',
      z.object({ card_id: z.string().meta({ description: 'The identifier of the Card.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cards/:card_id',
    describeRoute({
      operationId: 'update_a_card',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardSchema) } },
          description: 'Card',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Update a Card',
    }),
    validator(
      'param',
      z.object({ card_id: z.string().meta({ description: 'The card identifier.' }) }),
    ),
    validator('json', UpdateACardParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:card_id/details',
    describeRoute({
      operationId: 'retrieve_sensitive_details_for_a_card',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardDetailsSchema) } },
          description: 'Card Details',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve sensitive details for a Card',
    }),
    validator(
      'param',
      z.object({
        card_id: z
          .string()
          .meta({ description: 'The identifier of the Card to retrieve details for.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
