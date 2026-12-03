import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  MemberJoiningRuleRequestSchema,
  MemberJoiningRuleUpdateSchema,
  MemberJoiningRuleUpdatePartialSchema,
} from '../components'

export const memberJoiningRulesHandler = new Hono()
  .get(
    '/member-joining-rules',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String(), { examples: ['id1,id2,id3'] })),
        network_service: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/member-joining-rules', tbValidator('json', MemberJoiningRuleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/member-joining-rules/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/member-joining-rules/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', MemberJoiningRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/member-joining-rules/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/member-joining-rules/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: '' }) })),
    tbValidator('json', MemberJoiningRuleUpdatePartialSchema),
    (c) => { throw new Error('Not implemented') },
  )
