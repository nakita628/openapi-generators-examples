import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  LogoSchema,
  ScheduleTerminalActionsRequestSchema,
  TerminalReassignmentRequestSchema,
  TerminalSettingsSchema,
} from '../components'

export const terminalsHandler = new Hono()
  .get(
    '/terminals',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchQuery: Schema.optionalKey(Schema.String),
          otpQuery: Schema.optionalKey(Schema.String),
          countries: Schema.optionalKey(Schema.String),
          merchantIds: Schema.optionalKey(Schema.String),
          storeIds: Schema.optionalKey(Schema.String),
          brandModels: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/scheduleActions',
    sValidator('json', Schema.toStandardSchemaV1(ScheduleTerminalActionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/reassign',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TerminalReassignmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalLogos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalLogos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(LogoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terminals/:terminalId/terminalSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/terminals/:terminalId/terminalSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TerminalSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/unapply',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terminals/:terminalId/terminalThemes/:id/apply',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String, id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
