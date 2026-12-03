import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const groupsHandler = new Hono()
  .get('/groups/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.intersect([
        v.partial(
          v.object({
            name: v.lazy(
              () =>
                Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesNameOneOf0,
            ),
          }),
        ),
        v.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1),
        v.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/groups/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups',
    sValidator(
      'json',
      v.intersect([
        v.partial(
          v.object({
            name: v.union([
              v.pipe(
                v.string(),
                v.description('Group name'),
                v.metadata({ examples: ['test_group'] }),
              ),
              v.pipe(
                v.array(v.string()),
                v.description('array of group names'),
                v.metadata({ examples: [['test1', 'test2', 'test3']] }),
              ),
            ]),
          }),
        ),
        v.object({
          comment: v.pipe(
            v.optional(v.nullable(v.string()), null),
            v.description('User-provided free-text comment for this group'),
            v.metadata({ examples: ['Some comment for this group'] }),
          ),
        }),
        v.object({
          enabled: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Status of item'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
