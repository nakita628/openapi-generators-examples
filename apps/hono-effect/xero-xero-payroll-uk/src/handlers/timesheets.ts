import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TimesheetSchema, TimesheetLineSchema } from '../components'

export const timesheetsHandler = new Hono()
  .get(
    '/Timesheets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          filter: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TimesheetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Timesheets/:TimesheetID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Timesheets/:TimesheetID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID/Lines',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TimesheetLineSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID/Approve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID/RevertToDraft',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Timesheets/:TimesheetID/Lines/:TimesheetLineID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TimesheetID: Schema.String.check(Schema.isUUID()),
          TimesheetLineID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TimesheetLineSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Timesheets/:TimesheetID/Lines/:TimesheetLineID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TimesheetID: Schema.String.check(Schema.isUUID()),
          TimesheetLineID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
