import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CardProfileSchema,
  CardProfileListSchema,
  CreateACardProfileParametersSchema,
  ErrorSchema,
} from '../components'

export const cardProfilesHandler = new Hono()
  .get(
    '/card_profiles',
    describeRoute({
      operationId: 'list_card_profiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardProfileListSchema) } },
          description: 'Card Profile List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Card Profiles',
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
        'status.in': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'rejected', 'active', 'archived'])),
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
    '/card_profiles',
    describeRoute({
      operationId: 'create_a_card_profile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardProfileSchema) } },
          description: 'Card Profile',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a Card Profile',
    }),
    validator('json', CreateACardProfileParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/card_profiles/:card_profile_id',
    describeRoute({
      operationId: 'retrieve_a_card_profile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardProfileSchema) } },
          description: 'Card Profile',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Card Profile',
    }),
    validator(
      'param',
      z.object({
        card_profile_id: z.string().meta({ description: 'The identifier of the Card Profile.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
