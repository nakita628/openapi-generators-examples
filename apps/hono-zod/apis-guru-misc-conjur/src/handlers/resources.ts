import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountNameSchema, KindSchema, ResourceIDSchema, RoleTypeSchema } from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    sValidator(
      'query',
      z.object({
        account: AccountNameSchema.exactOptional(),
        kind: KindSchema.exactOptional(),
        search: z
          .string()
          .min(1)
          .meta({
            description: 'Only returns results that contain this string value',
            examples: ['password'],
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Return no more than this number of results', examples: [10] })
          .exactOptional(),
        count: z
          .stringbool()
          .meta({ description: 'Return only the count of results', examples: [true] })
          .exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:account',
    sValidator('param', z.object({ account: AccountNameSchema })),
    sValidator(
      'query',
      z.object({
        kind: KindSchema.exactOptional(),
        search: Paths1resourcesGetParameters2Schema.exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Return no more than this number of results', examples: [10] })
          .exactOptional(),
        count: z
          .stringbool()
          .meta({ description: 'Return only the count of results', examples: [true] })
          .exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:account/:kind',
    sValidator('param', z.object({ account: AccountNameSchema, kind: KindSchema })),
    sValidator(
      'query',
      z.object({
        search: Paths1resourcesGetParameters2Schema.exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Return no more than this number of results', examples: [10] })
          .exactOptional(),
        count: z
          .stringbool()
          .meta({ description: 'Return only the count of results', examples: [true] })
          .exactOptional(),
        role: RoleTypeSchema.exactOptional(),
        acting_as: RoleTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:account/:kind/:identifier',
    sValidator(
      'param',
      z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
    ),
    sValidator(
      'query',
      z.object({
        permitted_roles: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        privilege: z
          .string()
          .min(1)
          .meta({
            description: 'Denotes a type of permission allowed on a resource',
            examples: ['execute'],
          })
          .exactOptional(),
        check: z
          .stringbool()
          .meta({
            description: 'Checks whether a role has a privilege on a resource.',
            examples: [true],
          })
          .exactOptional(),
        role: RoleTypeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z
          .string()
          .regex(/^[a-zA-Z\d-]{1,255}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
