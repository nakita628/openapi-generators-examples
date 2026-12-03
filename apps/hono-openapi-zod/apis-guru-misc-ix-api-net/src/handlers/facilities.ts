import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FacilitySchema, ProblemResponseSchema } from '../components'

export const facilitiesHandler = new Hono()
  .get(
    '/facilities',
    describeRoute({
      description: 'Get a (filtered) list of `facilities`.',
      operationId: 'facilities_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(FacilitySchema)) } },
          description: 'List of: Facility',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [400] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Some fields did not validate.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/validation-error.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [401] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Authentication Credentials Invalid'] })
                        .exactOptional(),
                      type: z
                        .enum([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ])
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [403] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['You do not have permission to perform this action.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/permission-denied.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['facilities'],
    }),
    validator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        capability_media_type: z.string().exactOptional(),
        capability_speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        capability_speed__lt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        capability_speed__lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        capability_speed__gt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        capability_speed__gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        organisation_name: z.string().exactOptional(),
        metro_area: z.string().exactOptional(),
        metro_area_network: z.string().exactOptional(),
        address_country: z.string().exactOptional(),
        address_locality: z.string().exactOptional(),
        postal_code: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/facilities/:id',
    describeRoute({
      description: 'Retrieve a facility by id',
      operationId: 'facilities_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(FacilitySchema)) } },
          description: 'List of: Facility',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [401] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Authentication Credentials Invalid'] })
                        .exactOptional(),
                      type: z
                        .enum([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ])
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [403] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['You do not have permission to perform this action.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/permission-denied.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    ProblemResponseSchema,
                    z.object({
                      status: z
                        .any()
                        .meta({ examples: [404] })
                        .exactOptional(),
                      title: z
                        .any()
                        .meta({ examples: ['Not found.'] })
                        .exactOptional(),
                      type: z
                        .literal('https://errors.ix-api.net/v2/not-found.html')
                        .exactOptional(),
                    }),
                  ),
                  z.any(),
                ),
              ),
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['facilities'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
