import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PetSchema } from '../components'

export const petHandler = new Hono()
  .put('/pet', sValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
  .post('/pet', sValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/pet/findByStatus',
    sValidator(
      'query',
      v.object({
        status: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.picklist(['available', 'pending', 'sold']), 'available')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pet/findByTags',
    sValidator(
      'query',
      v.object({
        tags: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pet/:petId',
    sValidator(
      'param',
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pet/:petId',
    sValidator(
      'param',
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Updated name of the pet')),
          status: v.pipe(v.string(), v.description('Updated status of the pet')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pet/:petId',
    sValidator(
      'param',
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ api_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pet/:petId/uploadImage',
    sValidator(
      'param',
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          additionalMetadata: v.pipe(
            v.string(),
            v.description('Additional data to pass to server'),
          ),
          file: v.pipe(v.file(), v.description('file to upload')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
