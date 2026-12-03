import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const weaponHandler = new Hono()
  .get(
    '/weapon',
    sValidator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/weapon/search',
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/weapon/search',
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z.string().meta({ description: 'Weapon name' }).exactOptional(),
        handHeldWeapon: z
          .stringbool()
          .meta({ description: 'Whether it should be a hand-help weapon' })
          .exactOptional(),
        laserTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a laser technology' })
          .exactOptional(),
        plasmaTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a plasma technology' })
          .exactOptional(),
        photonicTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a photonic technology' })
          .exactOptional(),
        phaserTechnology: z
          .stringbool()
          .meta({ description: 'Whether it should be a phaser technology' })
          .exactOptional(),
        mirror: z
          .stringbool()
          .meta({ description: 'Whether this weapon should be from mirror universe' })
          .exactOptional(),
        alternateReality: z
          .stringbool()
          .meta({ description: 'Whether this weapon should be from alternate reality' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
