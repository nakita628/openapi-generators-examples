import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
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
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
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
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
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
      type({
        'connect-protocol-version': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('1')
          .describe('Define the version of the Connect protocol'),
        'connect-timeout-ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Define the timeout, in ms'),
      }),
    ),
    validator('json', SettingsV1UpsertRecordingRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
