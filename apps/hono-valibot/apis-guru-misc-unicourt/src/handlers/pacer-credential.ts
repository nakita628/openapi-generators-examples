import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PacerCredentialRequestSchema } from '../components'

export const pacerCredentialHandler = new Hono()
  .get(
    '/pacerCredential',
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/pacerCredential', sValidator('json', PacerCredentialRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/pacerCredential/:pacerUserId',
    sValidator(
      'param',
      v.object({ pacerUserId: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pacerCredential/:pacerUserId',
    sValidator(
      'param',
      v.object({ pacerUserId: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
