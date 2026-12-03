import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  MemberJoiningRuleRequestSchema,
  MemberJoiningRuleUpdateSchema,
  MemberJoiningRuleUpdatePartialSchema,
} from '../components'

export const memberJoiningRulesHandler = new Hono()
  .get(
    '/member-joining-rules',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ['id1,id2,id3'] }),
          ),
          network_service: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/member-joining-rules', sValidator('json', MemberJoiningRuleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/member-joining-rules/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/member-joining-rules/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', MemberJoiningRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/member-joining-rules/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/member-joining-rules/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.description('')) })),
    sValidator('json', MemberJoiningRuleUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
