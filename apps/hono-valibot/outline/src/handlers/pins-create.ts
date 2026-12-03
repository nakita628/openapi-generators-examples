import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pinsCreateHandler = new Hono().post(
  '/pins.create',
  sValidator(
    'json',
    v.object({
      documentId: v.pipe(
        v.string(),
        v.description(
          'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
        ),
      ),
      collectionId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
          ),
        ),
      ),
      index: v.optional(
        v.pipe(
          v.string(),
          v.description('An optional fractional index to control the position of the pin.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
