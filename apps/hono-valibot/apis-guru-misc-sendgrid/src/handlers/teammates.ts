import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teammatesHandler = new Hono()
  .get(
    '/teammates',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(500),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teammates',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.regex(/^.*@.*\..*/), v.minCodePoints(5), v.maxCodePoints(255)),
            v.description("New teammate's email"),
          ),
          is_admin: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Set to true if teammate should be an admin user'),
          ),
          scopes: v.pipe(
            v.array(v.string()),
            v.description(
              'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              email: 'teammate1@example.com',
              is_admin: false,
              scopes: ['user.profile.read', 'user.profile.update'],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teammates/pending',
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teammates/pending/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teammates/pending/:token/resend',
    sValidator('param', v.object({ token: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teammates/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teammates/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teammates/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          is_admin: v.pipe(
            v.boolean(),
            v.description(
              'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
            ),
          ),
          scopes: v.pipe(
            v.array(v.string()),
            v.description(
              'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
            ),
          ),
        }),
        v.metadata({
          examples: [{ is_admin: false, scopes: ['user.profile.read', 'user.profile.edit'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
