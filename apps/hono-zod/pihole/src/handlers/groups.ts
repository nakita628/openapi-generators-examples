import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsHandler = new Hono()
  .get('/groups/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z.intersection(
        z.intersection(
          z.object({
            name: z
              .lazy(
                () =>
                  Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesNameOneOf0,
              )
              .exactOptional(),
          }),
          z.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1),
        ),
        z.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups',
    sValidator(
      'json',
      z.intersection(
        z.intersection(
          z.object({
            name: z
              .xor([
                z.string().meta({ description: 'Group name', examples: ['test_group'] }),
                z
                  .array(z.string())
                  .meta({
                    description: 'array of group names',
                    examples: [['test1', 'test2', 'test3']],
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
                description: 'User-provided free-text comment for this group',
                examples: ['Some comment for this group'],
              })
              .exactOptional(),
          }),
        ),
        z.object({
          enabled: z
            .boolean()
            .default(true)
            .meta({ description: 'Status of item', examples: [true] })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
