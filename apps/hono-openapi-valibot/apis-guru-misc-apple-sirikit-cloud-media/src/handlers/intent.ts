import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddMediaIntentHandlingInvocationSchema,
  AddMediaIntentHandlingInvocationResponseSchema,
  PlayMediaIntentHandlingInvocationSchema,
  PlayMediaIntentHandlingInvocationResponseSchema,
  UpdateMediaAffinityIntentHandlingInvocationSchema,
  UpdateMediaAffinityIntentHandlingInvocationResponseSchema,
} from '../components'

export const intentHandler = new Hono()
  .post(
    '/intent/addMedia',
    describeRoute({
      operationId: 'addMediaIntentHandling',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(AddMediaIntentHandlingInvocationResponseSchema)),
            },
          },
          description: '',
          headers: {
            'x-applecloudextension-session-id': {
              schema: { maxLength: 128, minLength: 1, type: 'string' },
            },
          },
        },
      },
      summary: 'addMedia',
      tags: ['intent'],
    }),
    validator(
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
    validator('json', v.array(AddMediaIntentHandlingInvocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/intent/playMedia',
    describeRoute({
      operationId: 'playMediaIntentHandling',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(PlayMediaIntentHandlingInvocationResponseSchema)),
            },
          },
          description: '',
          headers: {
            'x-applecloudextension-session-id': {
              schema: { maxLength: 128, minLength: 1, type: 'string' },
            },
          },
        },
      },
      summary: 'playMedia',
      tags: ['intent'],
    }),
    validator(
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
    validator('json', v.array(PlayMediaIntentHandlingInvocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/intent/updateMediaAffinity',
    describeRoute({
      operationId: 'updateMediaAffinityIntentHandling',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(UpdateMediaAffinityIntentHandlingInvocationResponseSchema)),
            },
          },
          description: '',
          headers: {
            'x-applecloudextension-session-id': {
              schema: { maxLength: 128, minLength: 1, type: 'string' },
            },
          },
        },
      },
      summary: 'updateMediaAffinity',
      tags: ['intent'],
    }),
    validator(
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
    validator('json', v.array(UpdateMediaAffinityIntentHandlingInvocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
