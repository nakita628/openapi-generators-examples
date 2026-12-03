import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BusinessItemResourceSchema,
  BusinessItemResourceCollectionSchema,
  GovernmentOrganisationResourceCollectionSchema,
  HouseSchema,
  ParliamentaryProcessSchema,
  SeriesMembershipResourceCollectionSchema,
  SeriesMembershipTypeSchema,
  TreatyResourceSchema,
  TreatyResourceCollectionSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/BusinessItem/:id',
    describeRoute({
      operationId: 'GetBusinessItemById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BusinessItemResourceSchema) },
            'text/json': { schema: resolver(BusinessItemResourceSchema) },
            'text/plain': { schema: resolver(BusinessItemResourceSchema) },
          },
          description: 'The requested business item',
        },
        '400': { description: 'Bad Request' },
        '404': { description: "If the item doesn't exist" },
      },
      summary: 'Returns business item by ID.',
      tags: ['BusinessItem'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('Business item with the ID specified')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/GovernmentOrganisation',
    describeRoute({
      operationId: 'GetOrganisations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GovernmentOrganisationResourceCollectionSchema),
            },
            'text/json': { schema: resolver(GovernmentOrganisationResourceCollectionSchema) },
            'text/plain': { schema: resolver(GovernmentOrganisationResourceCollectionSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all government organisations.',
      tags: ['GovernmentOrganisation'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/SeriesMembership',
    describeRoute({
      operationId: 'GetSeriesMemberships',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SeriesMembershipResourceCollectionSchema) },
            'text/json': { schema: resolver(SeriesMembershipResourceCollectionSchema) },
            'text/plain': { schema: resolver(SeriesMembershipResourceCollectionSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all series memberships.',
      tags: ['SeriesMembership'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty',
    describeRoute({
      operationId: 'GetTreaties',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TreatyResourceCollectionSchema) },
            'text/json': { schema: resolver(TreatyResourceCollectionSchema) },
            'text/plain': { schema: resolver(TreatyResourceCollectionSchema) },
          },
          description: 'A list of treaties',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of treaties.',
      tags: ['Treaty'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          SearchText: v.pipe(
            v.nullable(v.string()),
            v.description('Treaties which contains the search text specified'),
          ),
          GovernmentOrganisationId: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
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
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Treaties with the government organisation id specified'),
          ),
          Series: SeriesMembershipTypeSchema,
          ParliamentaryProcess: ParliamentaryProcessSchema,
          DebateScheduled: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Treaties which contain a scheduled debate'),
          ),
          MotionToNotRatify: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Treaties which contain a motion to not ratify'),
          ),
          RecommendedNotRatify: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Treaties which are recommended to not ratify'),
          ),
          House: HouseSchema,
          Skip: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.description('The number of records to skip from the first, default is 0'),
          ),
          Take: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(2147483647),
            ),
            v.description('The number of records to return, default is 20'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id',
    describeRoute({
      operationId: 'GetTreatyById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TreatyResourceSchema) },
            'text/json': { schema: resolver(TreatyResourceSchema) },
            'text/plain': { schema: resolver(TreatyResourceSchema) },
          },
          description: 'Details of the requested treaty',
        },
        '400': { description: 'Bad Request' },
        '404': { description: "If the treaty can't be found" },
      },
      summary: 'Returns a treaty by ID.',
      tags: ['Treaty'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.nullable(v.string()), v.description('Treaty with ID specified')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Treaty/:id/BusinessItems',
    describeRoute({
      operationId: 'GetBusinessItemsByTreatyId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BusinessItemResourceCollectionSchema) },
            'text/json': { schema: resolver(BusinessItemResourceCollectionSchema) },
            'text/plain': { schema: resolver(BusinessItemResourceCollectionSchema) },
          },
          description: 'The business items for the requested treaty',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'If the treaty cannot be found' },
      },
      summary: 'Returns business items belonging to the treaty with ID.',
      tags: ['Treaty'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description('Business items belonging to treaty with the ID specified'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
