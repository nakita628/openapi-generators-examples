import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const updateWaveHandler = new Hono().post(
  '/UpdateWave',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
          v.description('Wave description.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Wave name.'),
        ),
      ),
      waveID: v.pipe(
        v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
        v.description('Wave ID.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
