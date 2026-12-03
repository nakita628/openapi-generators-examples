import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listsHandler = new Hono()
  .get('/lists/:list', sValidator('param', z.object({ list: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/lists/:list',
    sValidator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1),
            z.object({
              type: z
                .enum(['allow', 'block'])
                .meta({ description: 'Type of list', examples: ['block'] })
                .exactOptional(),
            }),
          ),
          z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
        ),
        z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/lists/:list', (c) => { throw new Error('Not implemented') })
  .get(
    '/lists',
    sValidator('query', z.object({ type: z.enum(['allow', 'block']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    sValidator('query', z.object({ type: z.enum(['allow', 'block']) })),
    sValidator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({
              address: z
                .xor([
                  z
                    .string()
                    .meta({
                      description: 'Address of the list',
                      examples: ['https://hosts-file.net/ad_servers.txt'],
                    }),
                  z
                    .array(z.string())
                    .meta({
                      description: 'array of list addresses',
                      examples: [['https://hosts-file.net/ad_servers.txt']],
                    }),
                ])
                .exactOptional(),
            }),
            z.object({
              comment: z
                .string()
                .nullable()
                .default(null)
                .meta({
                  description: 'User-provided free-text comment for this list',
                  examples: ['Some comment for this list'],
                })
                .exactOptional(),
            }),
          ),
          z.object({
            groups: z
              .array(z.int())
              .default([0])
              .meta({ description: 'Array of group IDs' })
              .exactOptional(),
          }),
        ),
        z.object({
          enabled: z
            .boolean()
            .default(true)
            .meta({ description: 'Status of domain', examples: [true] })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
