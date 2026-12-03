import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConnectProtocolVersionSchema,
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SettingsV1DeleteRecordingRuleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SettingsV1DeleteRecordingRuleRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SettingsV1GetRecordingRuleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SettingsV1GetRecordingRuleRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SettingsV1ListRecordingRulesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SettingsV1ListRecordingRulesRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SettingsV1UpsertRecordingRuleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SettingsV1UpsertRecordingRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
