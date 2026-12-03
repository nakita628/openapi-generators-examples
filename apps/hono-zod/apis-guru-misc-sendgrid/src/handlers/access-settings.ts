import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accessSettingsHandler = new Hono()
  .get(
    '/access_settings/activity',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access_settings/whitelist',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_settings/whitelist',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          ips: z
            .array(
              z.object({
                ip: z.string().meta({ description: 'An IP address that you want to allow.' }),
              }),
            )
            .meta({ description: 'An array containing the IP(s) you want to allow.' }),
        })
        .meta({
          examples: [
            { ips: [{ ip: '192.168.1.1' }, { ip: '192.*.*.*' }, { ip: '192.168.1.3/32' }] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_settings/whitelist',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          ids: z
            .array(z.int())
            .meta({
              description:
                'An array of the IDs of the IP address that you want to remove from your allow list.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ ids: [1, 2, 3] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access_settings/whitelist/:rule_id',
    sValidator('param', z.object({ rule_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_settings/whitelist/:rule_id',
    sValidator('param', z.object({ rule_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
