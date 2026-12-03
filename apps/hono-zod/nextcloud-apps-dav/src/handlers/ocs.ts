import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/apps/dav/api/v1/direct',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the file' }),
        expirationTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Duration until the link expires' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/events/upcoming',
    sValidator(
      'query',
      z.object({ location: z.string().nullable().default(null).exactOptional() }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId/now',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        firstDay: z
          .string()
          .meta({ description: 'First day of the absence in format `YYYY-MM-DD`' }),
        lastDay: z.string().meta({ description: 'Last day of the absence in format `YYYY-MM-DD`' }),
        status: z
          .string()
          .meta({ description: 'Short text that is set as user status during the absence' }),
        message: z
          .string()
          .meta({
            description: 'Longer multiline message that is shown to others during the absence',
          }),
        replacementUserId: z
          .string()
          .nullable()
          .meta({ description: 'User id of the replacement user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/calendar/export',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        target: z.string().meta({ description: 'calendar id' }),
        type: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'data format' })
          .exactOptional(),
        options: z
          .object({
            rangeStart: z.string(),
            rangeCount: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n)),
          })
          .meta({ description: 'configuration options' })
          .exactOptional(),
        user: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'system user id' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/calendar/import',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        transaction: z.string().meta({ description: 'client generated transaction id' }),
        target: z.string().meta({ description: 'calendar id' }),
        options: z
          .object({
            format: z.string().exactOptional(),
            validation: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
              .exactOptional(),
            errors: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n)]))
              .exactOptional(),
            supersede: z.boolean().exactOptional(),
            showCreated: z.boolean().exactOptional(),
            showUpdated: z.boolean().exactOptional(),
            showSkipped: z.boolean().exactOptional(),
            showErrors: z.boolean().exactOptional(),
          })
          .meta({ description: 'configuration options' }),
        data: z.string().meta({ description: 'calendar data' }),
        user: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'system user id' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/contacts/import',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        transaction: z.string().meta({ description: 'client generated transaction id' }),
        target: z.string().meta({ description: 'address book id' }),
        options: z
          .object({
            format: z.string().exactOptional(),
            validation: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
              .exactOptional(),
            errors: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n)]))
              .exactOptional(),
            supersede: z.boolean().exactOptional(),
          })
          .meta({ description: 'configuration options' }),
        data: z.string().meta({ description: 'contacts data' }),
        user: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'system user id' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
