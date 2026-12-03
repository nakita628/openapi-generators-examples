import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const h323Handler = new Hono()
  .get(
    '/h323/devices',
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        page_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/h323/devices',
    sValidator(
      'json',
      z
        .object({
          encryption: z
            .enum(['auto', 'yes', 'no'])
            .meta({
              description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
            }),
          ip: z.string().meta({ description: 'Device IP.' }),
          name: z.string().max(64).meta({ description: 'Device name.' }),
          protocol: z
            .enum(['H.323', 'SIP'])
            .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
        })
        .meta({ description: 'The H.323/SIP device object.' }),
    ),
    sValidator(
      'form',
      z
        .object({
          encryption: z
            .enum(['auto', 'yes', 'no'])
            .meta({
              description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
            }),
          ip: z.string().meta({ description: 'Device IP.' }),
          name: z.string().max(64).meta({ description: 'Device name.' }),
          protocol: z
            .enum(['H.323', 'SIP'])
            .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
        })
        .meta({ description: 'The H.323/SIP device object.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/h323/devices/:deviceId',
    sValidator('param', z.object({ deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/h323/devices/:deviceId',
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          encryption: z
            .enum(['auto', 'yes', 'no'])
            .meta({
              description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
            }),
          ip: z.string().meta({ description: 'Device IP.' }),
          name: z.string().max(64).meta({ description: 'Device name.' }),
          protocol: z
            .enum(['H.323', 'SIP'])
            .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
        })
        .meta({ description: 'The H.323/SIP device object.' }),
    ),
    sValidator(
      'form',
      z
        .object({
          encryption: z
            .enum(['auto', 'yes', 'no'])
            .meta({
              description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
            }),
          ip: z.string().meta({ description: 'Device IP.' }),
          name: z.string().max(64).meta({ description: 'Device name.' }),
          protocol: z
            .enum(['H.323', 'SIP'])
            .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
        })
        .meta({ description: 'The H.323/SIP device object.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
