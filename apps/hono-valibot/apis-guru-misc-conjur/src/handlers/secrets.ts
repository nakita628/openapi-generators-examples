import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    sValidator(
      'query',
      v.object({
        variable_ids: v.pipe(
          v.string(),
          v.description(
            'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
          ),
          v.metadata({ examples: ['myorg:variable:secret1,myorg:variable:secret1'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)),
          'accept-encoding': v.literal('base64'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:account/:kind/:identifier',
    sValidator(
      'param',
      v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Version of the resource (Conjur keeps the last 20 versions of a secret)',
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/:account/:kind/:identifier',
    sValidator(
      'param',
      v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    sValidator('query', v.partial(v.object({ expirations: v.string() }))),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
