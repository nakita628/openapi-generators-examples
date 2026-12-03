import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teammatesHandler = new Hono()
  .get(
    '/teammates',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .default(500)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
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
  .post(
    '/teammates',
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
          email: z
            .string()
            .regex(/^.*@.*\..*/)
            .min(5)
            .max(255)
            .meta({ description: "New teammate's email" }),
          is_admin: z
            .boolean()
            .default(false)
            .meta({ description: 'Set to true if teammate should be an admin user' }),
          scopes: z
            .array(z.string())
            .meta({
              description:
                'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
            }),
        })
        .meta({
          examples: [
            {
              email: 'teammate1@example.com',
              is_admin: false,
              scopes: ['user.profile.read', 'user.profile.update'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teammates/pending',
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
    '/teammates/pending/:token',
    sValidator('param', z.object({ token: z.string() })),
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
    '/teammates/pending/:token/resend',
    sValidator('param', z.object({ token: z.string() })),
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
    '/teammates/:username',
    sValidator('param', z.object({ username: z.string() })),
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
    '/teammates/:username',
    sValidator('param', z.object({ username: z.string() })),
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
  .patch(
    '/teammates/:username',
    sValidator('param', z.object({ username: z.string() })),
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
          is_admin: z
            .boolean()
            .meta({
              description:
                'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
            }),
          scopes: z
            .array(z.string())
            .meta({
              description:
                'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
            }),
        })
        .meta({
          examples: [{ is_admin: false, scopes: ['user.profile.read', 'user.profile.edit'] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
