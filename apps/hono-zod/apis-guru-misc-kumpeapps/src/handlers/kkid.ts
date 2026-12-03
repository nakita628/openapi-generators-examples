import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const kkidHandler = new Hono()
  .get(
    '/kkid/allowance',
    sValidator(
      'query',
      z.object({
        kidUserId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        transactionDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/allowance',
    sValidator(
      'query',
      z.object({
        kidUserId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        description: z.string(),
        transactionType: z
          .enum(['Add', 'Subtract'])
          .meta({
            description:
              'Sort order:\n * `Add` - Add Allowance\n * `Subtract` - Subtract Allowance\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/apns',
    sValidator(
      'query',
      z.object({
        kidUserId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        tool: z.enum(['register', 'subscribe', 'unsubscribe', 'send']),
        token: z.string().exactOptional(),
        devicename: z.string().exactOptional(),
        title: z.string().exactOptional(),
        message: z.string().exactOptional(),
        badge: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sound: z.string().exactOptional(),
        section: z
          .enum([
            'Chores',
            'Chores-New',
            'Chores-Reminders',
            'Allowance',
            'Allowance-New',
            'WishList',
          ])
          .exactOptional(),
        priority: z.enum(['passive', 'active', 'time-sensitive', 'critical']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/chorelist',
    sValidator(
      'query',
      z.object({
        kidUsername: z.string().exactOptional(),
        day: z
          .enum([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
          ])
          .exactOptional(),
        status: z.string().exactOptional(),
        blockDash: z.stringbool().exactOptional(),
        optional: z.stringbool().exactOptional(),
        canSteal: z.stringbool().exactOptional(),
        includeCalendar: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kkid/chorelist',
    sValidator(
      'query',
      z.object({
        idChoreList: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        status: z.string().exactOptional(),
        stolen: z.stringbool().exactOptional(),
        stolenBy: z.string().exactOptional(),
        nfcTag: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        altitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updatedByAutomation: z.stringbool().exactOptional(),
        whereDay: z
          .enum([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
            'Today',
          ])
          .exactOptional(),
        whereStatus: z.string().exactOptional(),
        whereName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/chorelist',
    sValidator(
      'query',
      z.object({
        kidUsername: z.string(),
        day: z
          .enum([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Weekly',
            'Today',
          ])
          .exactOptional(),
        nfcTag: z.string().exactOptional(),
        status: z.string().exactOptional(),
        choreName: z.string(),
        choreDescription: z.string().exactOptional(),
        choreNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        blockDash: z.stringbool().exactOptional(),
        oneTime: z.stringbool().exactOptional(),
        extraAllowance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        optional: z.stringbool().exactOptional(),
        reassignable: z.stringbool().exactOptional(),
        canSteal: z.stringbool().exactOptional(),
        startDate: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        requireObjectDetection: z.stringbool().exactOptional(),
        objectDetectionTag: z.string().exactOptional(),
        updatedByAutomation: z.stringbool().exactOptional(),
        aiIcon: z.string().exactOptional(),
        isCalendar: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kkid/chorelist',
    sValidator(
      'query',
      z.object({
        idChoreList: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/masteruser',
    sValidator(
      'query',
      z.object({
        username: z.string(),
        password: z.string(),
        email: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/share',
    sValidator(
      'query',
      z.object({
        linkUserId: z.string(),
        link: z.enum([
          'https://khome.kumpeapps.com/portal/wish-list.php',
          'https://khome.kumpeapps.com/portal/chores-today.php',
        ]),
        scope: z.enum(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']),
        scope2: z.enum(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']).exactOptional(),
        scope3: z.enum(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']).exactOptional(),
        scope4: z.enum(['WishList', 'WishListAdmin', 'Chores', 'ChoresAdmin']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/user',
    sValidator('query', z.object({ enableBool: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/userlist',
    sValidator(
      'query',
      z.object({
        isChild: z.stringbool().exactOptional(),
        isActive: z.stringbool().exactOptional(),
        isAdmin: z.stringbool().exactOptional(),
        enableAllowance: z.stringbool().exactOptional(),
        enableChores: z.stringbool().exactOptional(),
        userID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kkid/userlist',
    sValidator(
      'query',
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        username: z.string(),
        email: z.string(),
        firstName: z.string(),
        lastName: z.string(),
        emoji: z.string().exactOptional(),
        tmdbKey: z.string().exactOptional(),
        enableWishList: z.stringbool().exactOptional(),
        enableChores: z.stringbool().exactOptional(),
        enableAllowance: z.stringbool().exactOptional(),
        enableAdmin: z.stringbool().exactOptional(),
        enableTmdb: z.stringbool().exactOptional(),
        enableObjectDetection: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/userlist',
    sValidator(
      'query',
      z.object({
        username: z.string(),
        password: z.string(),
        email: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kkid/userlist',
    sValidator(
      'query',
      z.object({
        userID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kkid/wishlist',
    sValidator(
      'query',
      z.object({
        kidUserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kkid/wishlist',
    sValidator(
      'query',
      z.object({
        wishId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        title: z.string().exactOptional(),
        description: z.string().exactOptional(),
        priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        link: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kkid/wishlist',
    sValidator(
      'query',
      z.object({
        kidUserId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        title: z.string(),
        description: z.string().exactOptional(),
        priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        link: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kkid/wishlist',
    sValidator(
      'query',
      z.object({
        wishId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
