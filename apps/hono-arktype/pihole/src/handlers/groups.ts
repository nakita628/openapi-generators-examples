import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsHandler = new Hono()
  .get('/groups/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type(
        type(
          type({
            'name?':
              Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesNameOneOf0,
          }),
        ).and(Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1),
      ).and(Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups',
    sValidator(
      'json',
      type(
        type(
          type({
            'name?': type(type('string').describe('Group name')).or(
              type('string[]').describe('array of group names'),
            ),
          }),
        ).and(
          type({
            'comment?': type('string | null').describe(
              'User-provided free-text comment for this group',
            ),
          }),
        ),
      ).and(type({ 'enabled?': type('boolean').describe('Status of item') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
