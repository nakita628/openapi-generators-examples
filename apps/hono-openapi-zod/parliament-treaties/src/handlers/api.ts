import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        id: z.string().nullable().meta({ description: 'Business item with the ID specified' }),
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
      z.object({
        SearchText: z
          .string()
          .nullable()
          .meta({ description: 'Treaties which contains the search text specified' })
          .exactOptional(),
        GovernmentOrganisationId: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1).max(2147483647),
              )
              .nullable()
              .meta({ description: 'Treaties with the government organisation id specified' }),
          )
          .exactOptional(),
        Series: SeriesMembershipTypeSchema.exactOptional(),
        ParliamentaryProcess: ParliamentaryProcessSchema.exactOptional(),
        DebateScheduled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Treaties which contain a scheduled debate' }),
          )
          .exactOptional(),
        MotionToNotRatify: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Treaties which contain a motion to not ratify' }),
          )
          .exactOptional(),
        RecommendedNotRatify: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Treaties which are recommended to not ratify' }),
          )
          .exactOptional(),
        House: HouseSchema.exactOptional(),
        Skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .meta({ description: 'The number of records to skip from the first, default is 0' })
          .exactOptional(),
        Take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(2147483647),
          )
          .meta({ description: 'The number of records to return, default is 20' })
          .exactOptional(),
      }),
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
      z.object({ id: z.string().nullable().meta({ description: 'Treaty with ID specified' }) }),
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
      z.object({
        id: z
          .string()
          .nullable()
          .meta({ description: 'Business items belonging to treaty with the ID specified' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
