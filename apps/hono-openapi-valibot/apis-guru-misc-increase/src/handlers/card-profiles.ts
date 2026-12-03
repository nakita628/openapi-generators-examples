import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
          'status.in': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['pending', 'rejected', 'active', 'archived'])),
            ),
            v.description(
              'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            ),
          ),
        }),
      ),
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
      v.object({
        card_profile_id: v.pipe(v.string(), v.description('The identifier of the Card Profile.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
