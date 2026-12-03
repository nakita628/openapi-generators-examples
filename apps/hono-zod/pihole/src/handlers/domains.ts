import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const domainsHandler = new Hono()
  .get(
    '/domains/:type/:kind/:domain',
    sValidator('param', z.object({ domain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:type/:kind/:domain',
    sValidator('param', z.object({ domain: z.string() })),
    sValidator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                z.object({
                  type: z
                    .enum(['allow', 'deny'])
                    .meta({ description: 'String specifying domain type', examples: ['allow'] })
                    .exactOptional(),
                }),
                z.object({
                  kind: z
                    .enum(['exact', 'regex'])
                    .meta({ description: 'String specifying domain kind', examples: ['exact'] })
                    .exactOptional(),
                }),
              ),
              z.lazy(
                () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
              ),
            ),
            z.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2),
          ),
          z.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3),
        ),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:type/:kind/:domain',
    sValidator('param', z.object({ domain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type/:kind',
    sValidator('param', z.object({ kind: z.enum(['exact', 'regex']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:type/:kind',
    sValidator('param', z.object({ kind: z.enum(['exact', 'regex']) })),
    sValidator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({
              domain: z
                .xor([
                  z.string().meta({ description: 'Domain', examples: ['testdomain.com'] }),
                  z
                    .array(z.string())
                    .meta({
                      description: 'array of domains',
                      examples: [['testdomain.com', 'otherdomain.de']],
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
                  description: 'User-provided free-text comment for this domain',
                  examples: ['Some comment describing this domain'],
                })
                .exactOptional(),
            }),
          ),
          z.object({
            groups: z.array(z.int()).meta({ description: 'Array of group IDs' }).exactOptional(),
          }),
        ),
        z.object({
          enabled: z
            .boolean()
            .default(true)
            .meta({ description: 'Status of domain' })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type',
    sValidator('param', z.object({ type: z.enum(['allow', 'deny']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/domains', (c) => { throw new Error('Not implemented') })
