import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const githubAppHandler = new Hono()
  .get(
    '/github_app/connected_repositories',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/github_app/ghes_config', (c) => { throw new Error('Not implemented') })
  .get('/github_app/ghes/discover', (c) => { throw new Error('Not implemented') })
  .post(
    '/github_app/ghes/assign',
    sValidator(
      'json',
      z.object({
        workspace_id: z.string(),
        installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/github_app/ghes/assign/:workspace_id/:installation_id',
    sValidator(
      'param',
      z.object({ workspace_id: z.string(), installation_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
