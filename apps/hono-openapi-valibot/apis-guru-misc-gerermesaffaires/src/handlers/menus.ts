import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SpaceOneMenusResponse } from '../components'

export const menusHandler = new Hono()
  .get(
    '/menus',
    describeRoute({
      description: 'Returns predefined entries',
      responses: { '200': SpaceOneMenusResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/menus/:menuId/documents',
    describeRoute({
      description: 'add a document to the target menuId',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ Report: v.pipe(v.object({}), v.metadata({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
          description: 'Report of upload',
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot', 'box', 'hub'] }],
    }),
    validator(
      'param',
      v.object({ menuId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'json',
      v.object({
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.partial(
          v.object({
            Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Document'] })),
          }),
        ),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    validator(
      'form',
      v.object({
        Author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] }))),
        Comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['my document'] }))),
        Date: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20161203'] }))),
        File: v.file(),
        Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
