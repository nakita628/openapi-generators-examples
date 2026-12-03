import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AnalystDataIDSchema,
  AnalystDataTypeSchema,
  AnalystObjectTypeSchema,
  AnalystNoteSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
  OrganisationNameSchema,
  UUIDSchema,
} from '../components'

export const analystDataHandler = new Hono()
  .post(
    '/analystData/add/:analystType/:analystObjectUUID/:analystObjectType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analystType: AnalystDataTypeSchema,
          analystObjectUUID: UUIDSchema,
          analystObjectType: AnalystObjectTypeSchema,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/edit/:analystType/:analystDataID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analystType: AnalystDataTypeSchema,
          analystDataID: Schema.Union([AnalystDataIDSchema, UUIDSchema]),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analystData/delete/:analystType/:analystDataID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analystType: AnalystDataTypeSchema,
          analystDataID: Schema.Union([AnalystDataIDSchema, UUIDSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/index/:analystType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ analystType: AnalystDataTypeSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/view/:analystType/:analystDataID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analystType: AnalystDataTypeSchema,
          analystDataID: Schema.Union([AnalystDataIDSchema, UUIDSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/indexMinimal',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgc_name: Schema.optionalKey(
            Schema.Union([OrganisationNameSchema, Schema.Array(OrganisationNameSchema)]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
