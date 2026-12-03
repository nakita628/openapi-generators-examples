import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AddMediaIntentHandlingInvocationSchema,
  PlayMediaIntentHandlingInvocationSchema,
  UpdateMediaAffinityIntentHandlingInvocationSchema,
} from '../components'

export const intentHandler = new Hono()
  .post(
    '/intent/addMedia',
    sValidator(
      'header',
      v.object({
        'x-applecloudextension-session-id': v.pipe(
          v.string(),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        'x-applecloudextension-retry-count': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        'request-timeout': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
        'user-agent': v.pipe(
          v.string(),
          v.regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
          v.maxCodePoints(250),
        ),
        'accept-language': v.string(),
      }),
    ),
    sValidator('json', v.array(AddMediaIntentHandlingInvocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/intent/playMedia',
    sValidator(
      'header',
      v.object({
        'x-applecloudextension-session-id': v.pipe(
          v.string(),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        'x-applecloudextension-retry-count': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        'request-timeout': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
        'user-agent': v.pipe(
          v.string(),
          v.regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
          v.maxCodePoints(250),
        ),
        'accept-language': v.string(),
      }),
    ),
    sValidator('json', v.array(PlayMediaIntentHandlingInvocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/intent/updateMediaAffinity',
    sValidator(
      'header',
      v.object({
        'x-applecloudextension-session-id': v.pipe(
          v.string(),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        'x-applecloudextension-retry-count': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        'request-timeout': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
        'user-agent': v.pipe(
          v.string(),
          v.regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/),
          v.maxCodePoints(250),
        ),
        'accept-language': v.string(),
      }),
    ),
    sValidator('json', v.array(UpdateMediaAffinityIntentHandlingInvocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
