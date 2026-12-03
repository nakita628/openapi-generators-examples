import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const changeRequestsHandler = new Hono()
  .get(
    '/changeRequests/:changeRequestId',
    sValidator(
      'param',
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId',
    sValidator(
      'param',
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(v.string(), v.description('Change request description')),
          name: v.pipe(v.string(), v.description('Change request name')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changeRequests/:changeRequestId',
    sValidator(
      'param',
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId/accept',
    sValidator(
      'param',
      v.object({
        changeRequestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          status: v.pipe(
            v.picklist(['pending deployment', 'deployed']),
            v.description('New status of the change request'),
            v.metadata({ examples: ['deployed'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
