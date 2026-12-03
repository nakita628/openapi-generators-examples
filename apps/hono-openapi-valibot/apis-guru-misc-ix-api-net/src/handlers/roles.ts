import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProblemResponseSchema, RoleSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      description: 'List all roles available.',
      operationId: 'roles_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(RoleSchema)) } },
          description: 'List of: A role for a contact',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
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
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
          name: v.string(),
          contact: v.string(),
        }),
      ),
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
                v.intersect([
                  ProblemResponseSchema,
                  v.partial(
                    v.object({
                      status: v.pipe(v.any(), v.metadata({ examples: [401] })),
                      title: v.pipe(
                        v.any(),
                        v.metadata({ examples: ['Authentication Credentials Invalid'] }),
                      ),
                      type: v.picklist([
                        'https://errors.ix-api.net/v2/authentication-error.html',
                        'https://errors.ix-api.net/v2/signature-expired.html',
                      ]),
                    }),
                  ),
                  v.any(),
                ]),
              ),
            },
          },
          description: 'Authentication',
        },
      },
      tags: ['roles'],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
