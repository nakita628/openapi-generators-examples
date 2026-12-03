import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  NewEntityRequestSchema,
  NewModelRequestSchema,
  NewTokenRequestSchema,
  NewUserRequestSchema,
  ToggleRequestSchema,
  ToggleUserRequestSchema,
} from '../components'

export const administrationHandler = new Hono()
  .get(
    '/administration/entity',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/administration/entity',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', ToggleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/entity',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', NewEntityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/administration/entity/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/file-to-json',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator(
      'form',
      v.object({
        File: v.file(),
        Periodicity: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administration/model',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/model',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', NewModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administration/model/:entityId',
    sValidator(
      'param',
      v.object({
        entityId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/model/:entityId',
    sValidator(
      'param',
      v.object({
        entityId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', NewModelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/planning-level/lock',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/administration/planning-level/:entityId/:id',
    sValidator(
      'param',
      v.object({
        entityId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/token',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', NewTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/administration/user',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administration/user',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', NewUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/administration/user/lock',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', ToggleUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administration/user/:entityId',
    sValidator(
      'param',
      v.object({
        entityId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/administration/user/:entityId/:id',
    sValidator(
      'param',
      v.object({
        entityId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
