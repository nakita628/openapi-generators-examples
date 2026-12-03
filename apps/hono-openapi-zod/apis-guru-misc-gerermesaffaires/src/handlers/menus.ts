import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  Report: z
                    .object({})
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Report of upload',
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot', 'box', 'hub'] }],
    }),
    validator('param', z.object({ menuId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'json',
      z.object({
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.object({
          Content64Encoded: z
            .string()
            .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
            .exactOptional(),
          Name: z
            .string()
            .meta({ examples: ['Mon Document'] })
            .exactOptional(),
        }),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    ),
    validator(
      'form',
      z.object({
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.file(),
        Title: z.string().meta({ examples: ['Facture décembre'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
