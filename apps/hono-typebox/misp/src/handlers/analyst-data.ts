import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
      }),
    ),
    tbValidator(
      'json',
      Type.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/edit/:analystType/:analystDataID',
    tbValidator(
      'param',
      Type.Object({
        analystType: AnalystDataTypeSchema,
        analystDataID: Type.Union([AnalystDataIDSchema, UUIDSchema]),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analystData/delete/:analystType/:analystDataID',
    tbValidator(
      'param',
      Type.Object({
        analystType: AnalystDataTypeSchema,
        analystDataID: Type.Union([AnalystDataIDSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/index/:analystType',
    tbValidator('param', Type.Object({ analystType: AnalystDataTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/view/:analystType/:analystDataID',
    tbValidator(
      'param',
      Type.Object({
        analystType: AnalystDataTypeSchema,
        analystDataID: Type.Union([AnalystDataIDSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/indexMinimal',
    tbValidator(
      'json',
      Type.Object({
        orgc_name: Type.Optional(
          Type.Union([OrganisationNameSchema, Type.Array(OrganisationNameSchema)]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
