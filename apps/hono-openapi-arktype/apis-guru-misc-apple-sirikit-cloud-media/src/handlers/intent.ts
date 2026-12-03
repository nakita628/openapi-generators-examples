import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type(AddMediaIntentHandlingInvocationResponseSchema).array()),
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
      type({
        'x-applecloudextension-session-id': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-applecloudextension-retry-count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'request-timeout': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'user-agent': type('string')
          .and(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'accept-language': 'string',
      }),
    ),
    validator('json', type(AddMediaIntentHandlingInvocationSchema).array()),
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
              schema: resolver(type(PlayMediaIntentHandlingInvocationResponseSchema).array()),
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
      type({
        'x-applecloudextension-session-id': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-applecloudextension-retry-count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'request-timeout': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'user-agent': type('string')
          .and(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'accept-language': 'string',
      }),
    ),
    validator('json', type(PlayMediaIntentHandlingInvocationSchema).array()),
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
              schema: resolver(
                type(UpdateMediaAffinityIntentHandlingInvocationResponseSchema).array(),
              ),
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
      type({
        'x-applecloudextension-session-id': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-applecloudextension-retry-count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'request-timeout': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'user-agent': type('string')
          .and(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'accept-language': 'string',
      }),
    ),
    validator('json', type(UpdateMediaAffinityIntentHandlingInvocationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
