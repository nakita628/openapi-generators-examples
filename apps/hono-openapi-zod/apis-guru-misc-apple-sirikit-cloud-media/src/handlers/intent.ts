import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.array(AddMediaIntentHandlingInvocationResponseSchema)),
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
      z.object({
        'x-applecloudextension-session-id': z.string().min(1).max(128),
        'x-applecloudextension-retry-count': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        'request-timeout': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        ),
        'user-agent': z
          .string()
          .regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .max(250),
        'accept-language': z.string(),
      }),
    ),
    validator('json', z.array(AddMediaIntentHandlingInvocationSchema)),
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
              schema: resolver(z.array(PlayMediaIntentHandlingInvocationResponseSchema)),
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
      z.object({
        'x-applecloudextension-session-id': z.string().min(1).max(128),
        'x-applecloudextension-retry-count': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        'request-timeout': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        ),
        'user-agent': z
          .string()
          .regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .max(250),
        'accept-language': z.string(),
      }),
    ),
    validator('json', z.array(PlayMediaIntentHandlingInvocationSchema)),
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
              schema: resolver(z.array(UpdateMediaAffinityIntentHandlingInvocationResponseSchema)),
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
      z.object({
        'x-applecloudextension-session-id': z.string().min(1).max(128),
        'x-applecloudextension-retry-count': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        'request-timeout': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        ),
        'user-agent': z
          .string()
          .regex(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .max(250),
        'accept-language': z.string(),
      }),
    ),
    validator('json', z.array(UpdateMediaAffinityIntentHandlingInvocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
