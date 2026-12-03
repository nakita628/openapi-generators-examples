import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountNameSchema, KindSchema, ResourceIDSchema, RoleTypeSchema } from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    sValidator(
      'query',
      v.partial(
        v.object({
          account: AccountNameSchema,
          kind: KindSchema,
          search: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Only returns results that contain this string value'),
            v.metadata({ examples: ['password'] }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Skips this many items before returning the rest'),
            v.metadata({ examples: [20] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Return no more than this number of results'),
            v.metadata({ examples: [10] }),
          ),
          count: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Return only the count of results'),
            v.metadata({ examples: [true] }),
          ),
          role: RoleTypeSchema,
          acting_as: RoleTypeSchema,
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:account',
    sValidator('param', v.object({ account: AccountNameSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          kind: KindSchema,
          search: Paths1resourcesGetParameters2Schema,
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Skips this many items before returning the rest'),
            v.metadata({ examples: [20] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Return no more than this number of results'),
            v.metadata({ examples: [10] }),
          ),
          count: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Return only the count of results'),
            v.metadata({ examples: [true] }),
          ),
          role: RoleTypeSchema,
          acting_as: RoleTypeSchema,
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:account/:kind',
    sValidator('param', v.object({ account: AccountNameSchema, kind: KindSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          search: Paths1resourcesGetParameters2Schema,
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Skips this many items before returning the rest'),
            v.metadata({ examples: [20] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Return no more than this number of results'),
            v.metadata({ examples: [10] }),
          ),
          count: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Return only the count of results'),
            v.metadata({ examples: [true] }),
          ),
          role: RoleTypeSchema,
          acting_as: RoleTypeSchema,
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:account/:kind/:identifier',
    sValidator(
      'param',
      v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          permitted_roles: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
          privilege: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Denotes a type of permission allowed on a resource'),
            v.metadata({ examples: ['execute'] }),
          ),
          check: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Checks whether a role has a privilege on a resource.'),
            v.metadata({ examples: [true] }),
          ),
          role: RoleTypeSchema,
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
