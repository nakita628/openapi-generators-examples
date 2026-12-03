import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateAudienceRequestSchema,
  IntercomVersionSchema,
  UpdateAudienceRequestSchema,
} from '../components'

export const audiencesHandler = new Hono()
  .get(
    '/audiences',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(50),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/audiences',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', CreateAudienceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audiences/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/audiences/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', UpdateAudienceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/audiences/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
