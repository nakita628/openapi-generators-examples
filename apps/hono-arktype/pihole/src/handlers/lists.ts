import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listsHandler = new Hono()
  .get('/lists/:list', sValidator('param', type({ list: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/lists/:list',
    sValidator(
      'json',
      type(
        type(
          type(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1).and(
            type({ 'type?': type("'allow' | 'block'").describe('Type of list') }),
          ),
        ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
      ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/lists/:list', (c) => { throw new Error('Not implemented') })
  .get('/lists', sValidator('query', type({ 'type?': "'allow' | 'block'" })), (c) => { throw new Error('Not implemented') })
  .post(
    '/lists',
    sValidator('query', type({ type: "'allow' | 'block'" })),
    sValidator(
      'json',
      type(
        type(
          type(
            type({
              'address?': type(type('string').describe('Address of the list')).or(
                type('string[]').describe('array of list addresses'),
              ),
            }),
          ).and(
            type({
              'comment?': type('string | null').describe(
                'User-provided free-text comment for this list',
              ),
            }),
          ),
        ).and(type({ 'groups?': type('number.integer[]').describe('Array of group IDs') })),
      ).and(type({ 'enabled?': type('boolean').describe('Status of domain') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
