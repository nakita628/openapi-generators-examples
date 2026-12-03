import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProblemResponseSchema, RoleSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      description: 'List all roles available.',
      operationId: 'roles_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(RoleSchema)) } },
          description: 'List of: A role for a contact',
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
      },
      tags: ['roles'],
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
        name: z.string().exactOptional(),
        contact: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:id',
    describeRoute({
      description: 'Get a single `Role`.',
      operationId: 'roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: 'A role for a contact',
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
      },
      tags: ['roles'],
    }),
    validator('param', z.object({ id: z.string().meta({ description: '' }) })),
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
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
