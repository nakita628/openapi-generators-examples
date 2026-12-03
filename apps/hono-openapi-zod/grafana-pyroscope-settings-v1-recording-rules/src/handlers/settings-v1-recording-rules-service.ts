import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConnectErrorSchema,
  SettingsV1DeleteRecordingRuleRequestSchema,
  SettingsV1DeleteRecordingRuleResponseSchema,
  SettingsV1GetRecordingRuleRequestSchema,
  SettingsV1GetRecordingRuleResponseSchema,
  SettingsV1ListRecordingRulesRequestSchema,
  SettingsV1ListRecordingRulesResponseSchema,
  SettingsV1UpsertRecordingRuleRequestSchema,
  SettingsV1UpsertRecordingRuleResponseSchema,
} from '../components'

export const settingsV1RecordingRulesServiceHandler = new Hono()
  .post(
    '/settings.v1.RecordingRulesService/DeleteRecordingRule',
    describeRoute({
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'DeleteRecordingRule',
      operationId: 'settings.v1.RecordingRulesService.DeleteRecordingRule',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SettingsV1DeleteRecordingRuleResponseSchema) },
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
    validator('json', SettingsV1DeleteRecordingRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings.v1.RecordingRulesService/GetRecordingRule',
    describeRoute({
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'GetRecordingRule',
      operationId: 'settings.v1.RecordingRulesService.GetRecordingRule',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SettingsV1GetRecordingRuleResponseSchema) },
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
    validator('json', SettingsV1GetRecordingRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings.v1.RecordingRulesService/ListRecordingRules',
    describeRoute({
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'ListRecordingRules',
      operationId: 'settings.v1.RecordingRulesService.ListRecordingRules',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SettingsV1ListRecordingRulesResponseSchema) },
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
    validator('json', SettingsV1ListRecordingRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings.v1.RecordingRulesService/UpsertRecordingRule',
    describeRoute({
      tags: ['settings.v1.RecordingRulesService'],
      summary: 'UpsertRecordingRule',
      operationId: 'settings.v1.RecordingRulesService.UpsertRecordingRule',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SettingsV1UpsertRecordingRuleResponseSchema) },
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
    validator('json', SettingsV1UpsertRecordingRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
