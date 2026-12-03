import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CSIVolumeCreateRequestSchema, CSIVolumeRegisterRequestSchema } from '../components'

export const volumeHandler = new Hono()
  .get(
    '/volume/csi/:volumeId',
    sValidator('param', v.object({ volumeId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          next_token: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          index: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'x-nomad-token': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volume/csi/:volumeId',
    sValidator('param', v.object({ volumeId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    sValidator('json', CSIVolumeRegisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volume/csi/:volumeId',
    sValidator('param', v.object({ volumeId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          force: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volume/csi/:volumeId/:action',
    sValidator('param', v.object({ volumeId: v.string(), action: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    sValidator('json', CSIVolumeCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volume/csi/:volumeId/:action',
    sValidator('param', v.object({ volumeId: v.string(), action: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          node: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
