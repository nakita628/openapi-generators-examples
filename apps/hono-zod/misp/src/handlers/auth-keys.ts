import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  UserIdSchema,
  UUIDSchema,
  IsReadOnlySchema,
  PageSearchFilterSchema,
  LimitSearchFilterSchema,
  DateRestSearchFilterSchema,
  AuthKeyIdSchema,
} from '../components'

export const authKeysHandler = new Hono()
  .get('/auth_keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth_keys',
    sValidator(
      'json',
      z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        id: AuthKeyIdSchema.exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        authkey_start: z
          .string()
          .meta({ description: 'Search term matching the first 4 characters of the authkey' })
          .exactOptional(),
        authkey_end: z
          .string()
          .meta({ description: 'Search term matching the last 4 characters of the authkey' })
          .exactOptional(),
        created: DateRestSearchFilterSchema.exactOptional(),
        expiration: DateRestSearchFilterSchema.exactOptional(),
        read_only: IsReadOnlySchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .string()
          .meta({
            description: 'Stringified JSON array of the IP addresses.',
            examples: ['["127.0.0.1","127.0.0.2"]'],
          })
          .exactOptional(),
        last_used: DateRestSearchFilterSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/add/:userId',
    sValidator('param', z.object({ userId: UserIdSchema })),
    sValidator(
      'json',
      z.object({
        uuid: UUIDSchema.exactOptional(),
        read_only: IsReadOnlySchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
          .nullable()
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth_keys/view/:authKeyId',
    sValidator('param', z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/edit/:authKeyId',
    sValidator('param', z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) })),
    sValidator(
      'json',
      z.object({
        read_only: IsReadOnlySchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
          .nullable()
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth_keys/delete/:authKeyId',
    sValidator('param', z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
