import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        display: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        entities: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.string(), 'all'),
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        member_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
        memberCreator: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        memberCreator_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ text: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/actions/:id', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/actions/:id/:field',
    sValidator('param', v.object({ id: TrelloIDSchema, field: ActionFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/board',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.partial(v.object({ fields: BoardFieldsSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/card',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(CardFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/list',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(ListFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/member',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(MemberFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/memberCreator',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(MemberFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/organization',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(OrganizationFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id/text',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ value: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions',
    sValidator('param', v.object({ idAction: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actions/:idAction/reactions',
    sValidator('param', v.object({ idAction: TrelloIDSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          shortName: v.pipe(
            v.string(),
            v.description('The primary `shortName` of the emoji to add. See [/emoji](#emoji)'),
          ),
          skinVariation: v.pipe(
            v.string(),
            v.description('The `skinVariation` of the emoji to add. See [/emoji](#emoji)'),
          ),
          native: v.pipe(
            v.string(),
            v.description('The emoji to add as a native unicode emoji. See [/emoji](#emoji)'),
          ),
          unified: v.pipe(
            v.string(),
            v.description('The `unified` value of the emoji to add. See [/emoji](#emoji)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions/:id',
    sValidator('param', v.object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:idAction/reactions/:id',
    sValidator('param', v.object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactionsSummary',
    sValidator('param', v.object({ idAction: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
