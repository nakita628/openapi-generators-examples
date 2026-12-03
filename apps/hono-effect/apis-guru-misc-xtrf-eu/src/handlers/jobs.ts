import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AssignVendorDTOSchema,
  InstructionsDTOSchema,
  JobDatesDtoSchema,
  JobStatusDTOSchema,
} from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs/:jobId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/dates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(JobDatesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId/files',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:jobId/files/output',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId/files/:fileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          fileId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/instructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(InstructionsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(JobStatusDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:jobId/vendor',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AssignVendorDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
