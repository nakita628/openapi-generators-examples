import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PetSchema } from '../components'

export const petHandler = new Hono()
  .put('/pet', sValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
  .post('/pet', sValidator('json', PetSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/pet/findByStatus',
    sValidator(
      'query',
      z.object({
        status: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['available', 'pending', 'sold']).default('available')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pet/findByTags',
    sValidator(
      'query',
      z.object({
        tags: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pet/:petId',
    sValidator('param', z.object({ petId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pet/:petId',
    sValidator('param', z.object({ petId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'form',
      z.object({
        name: z.string().meta({ description: 'Updated name of the pet' }).exactOptional(),
        status: z.string().meta({ description: 'Updated status of the pet' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pet/:petId',
    sValidator('param', z.object({ petId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pet/:petId/uploadImage',
    sValidator('param', z.object({ petId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'form',
      z.object({
        additionalMetadata: z
          .string()
          .meta({ description: 'Additional data to pass to server' })
          .exactOptional(),
        file: z.file().meta({ description: 'file to upload' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
