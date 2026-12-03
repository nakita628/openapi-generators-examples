import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const relationsHandler = new Hono()
  .get('/relations', (c) => { throw new Error('Not implemented') })
  .post(
    '/relations',
    sValidator(
      'json',
      v.partial(
        v.object({
          collection_many: v.pipe(
            v.string(),
            v.description('Collection that has the field that holds the foreign key.'),
            v.metadata({ examples: ['articles'] }),
          ),
          collection_one: v.pipe(
            v.string(),
            v.description('Collection on the _one_ side of the relationship.'),
            v.metadata({ examples: ['authors'] }),
          ),
          field_many: v.pipe(
            v.string(),
            v.description(
              'Foreign key. Field that holds the primary key of the related collection.',
            ),
            v.metadata({ examples: ['author'] }),
          ),
          field_one: v.pipe(
            v.string(),
            v.description('Alias column that serves as the _one_ side of the relationship.'),
            v.metadata({ examples: ['books'] }),
          ),
          junction_field: v.pipe(
            v.string(),
            v.description(
              'Field on the junction table that holds the primary key of the related collection.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relations/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/relations/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/relations/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          collection_many: v.pipe(
            v.string(),
            v.description('Collection that has the field that holds the foreign key.'),
          ),
          collection_one: v.pipe(
            v.string(),
            v.description('Collection on the _one_ side of the relationship.'),
          ),
          field_many: v.pipe(
            v.string(),
            v.description(
              'Foreign key. Field that holds the primary key of the related collection.',
            ),
          ),
          field_one: v.pipe(
            v.string(),
            v.description('Alias column that serves as the _one_ side of the relationship.'),
            v.metadata({ examples: ['books'] }),
          ),
          junction_field: v.pipe(
            v.string(),
            v.description(
              'Field on the junction table that holds the primary key of the related collection.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
