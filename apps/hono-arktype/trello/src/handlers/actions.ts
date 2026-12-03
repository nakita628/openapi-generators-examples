import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ActionFieldsSchema,
  BoardFieldsSchema,
  CardFieldsSchema,
  TrelloIDSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  OrganizationFieldsSchema,
} from '../components'

export const actionsHandler = new Hono()
  .get(
    '/actions/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': 'string',
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member_fields?': 'string',
        'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memberCreator_fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ text: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/actions/:id', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/actions/:id/:field',
    sValidator('param', type({ id: TrelloIDSchema, field: ActionFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/board',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': BoardFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/card',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': CardFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/list',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': ListFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/member',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': MemberFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/memberCreator',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': MemberFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/organization',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': OrganizationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id/text',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ value: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions',
    sValidator('param', type({ idAction: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'emoji?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actions/:idAction/reactions',
    sValidator('param', type({ idAction: TrelloIDSchema })),
    sValidator(
      'json',
      type({
        'shortName?': type('string').describe(
          'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
        ),
        'skinVariation?': type('string').describe(
          'The `skinVariation` of the emoji to add. See [/emoji](#emoji)',
        ),
        'native?': type('string').describe(
          'The emoji to add as a native unicode emoji. See [/emoji](#emoji)',
        ),
        'unified?': type('string').describe(
          'The `unified` value of the emoji to add. See [/emoji](#emoji)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions/:id',
    sValidator('param', type({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'emoji?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:idAction/reactions/:id',
    sValidator('param', type({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactionsSummary',
    sValidator('param', type({ idAction: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
