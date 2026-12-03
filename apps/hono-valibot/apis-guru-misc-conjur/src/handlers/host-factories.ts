import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hostFactoriesHandler = new Hono().post(
  '/host_factories/hosts',
  sValidator(
    'header',
    v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
  ),
  sValidator(
    'form',
    v.pipe(
      v.object({
        annotations: v.optional(
          v.pipe(
            v.object({}),
            v.description('Annotations to apply to the new host'),
            v.metadata({ examples: [{ description: 'new db host', puppet: 'true' }] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'Identifier of the host to be created. It will be created within the account of the host factory.',
          ),
          v.metadata({ examples: ['my-new-host'] }),
        ),
      }),
      v.metadata({ examples: [{ id: 'new-host' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
