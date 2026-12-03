import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EndpointGetAudiencesSchema,
  EndpointGetAudiencesIDSchema,
  EndpointPostAudiencesIDMembershipsSchema,
} from '../components'

export const audiencesHandler = new Hono()
  .get(
    '/audiences',
    describeRoute({
      description:
        "Fetch all Daniapp audience segments that comprise the current access token's bubble.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetAudiencesSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['audiences'],
    }),
    validator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audiences/:ID',
    describeRoute({
      description:
        "Fetch an array of Daniapp audience segments that comprise the current access token's bubble.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetAudiencesIDSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['audiences'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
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
          ),
          v.maxLength(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audiences/:ID/memberships',
    describeRoute({
      description:
        "Create a membership record for the OAuth'ed end-user based on the current audience segment/bubble combination.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointPostAudiencesIDMembershipsSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['audiences'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
