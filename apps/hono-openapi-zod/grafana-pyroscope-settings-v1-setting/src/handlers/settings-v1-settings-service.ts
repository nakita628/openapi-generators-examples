import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConnectErrorSchema,
  SettingsV1DeleteSettingsRequestSchema,
  SettingsV1DeleteSettingsResponseSchema,
  SettingsV1GetSettingsRequestSchema,
  SettingsV1GetSettingsResponseSchema,
  SettingsV1SetSettingsRequestSchema,
  SettingsV1SetSettingsResponseSchema,
} from '../components'

export const settingsV1SettingsServiceHandler = new Hono()
  .post(
    '/settings.v1.SettingsService/Delete',
    describeRoute({
      tags: ['settings.v1.SettingsService'],
      summary: 'Delete',
      operationId: 'settings.v1.SettingsService.Delete',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SettingsV1DeleteSettingsResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
      }),
    ),
    validator('json', SettingsV1DeleteSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings.v1.SettingsService/Get',
    describeRoute({
      tags: ['settings.v1.SettingsService'],
      summary: 'Get',
      operationId: 'settings.v1.SettingsService.Get',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SettingsV1GetSettingsResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
      }),
    ),
    validator('json', SettingsV1GetSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings.v1.SettingsService/Set',
    describeRoute({
      tags: ['settings.v1.SettingsService'],
      summary: 'Set',
      operationId: 'settings.v1.SettingsService.Set',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SettingsV1SetSettingsResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
      }),
    ),
    validator('json', SettingsV1SetSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
