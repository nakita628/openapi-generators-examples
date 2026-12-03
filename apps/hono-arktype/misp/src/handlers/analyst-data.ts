import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
      }),
    ),
    sValidator(
      'json',
      type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/edit/:analystType/:analystDataID',
    sValidator(
      'param',
      type({
        analystType: AnalystDataTypeSchema,
        analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
      }),
    ),
    sValidator(
      'json',
      type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analystData/delete/:analystType/:analystDataID',
    sValidator(
      'param',
      type({
        analystType: AnalystDataTypeSchema,
        analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/index/:analystType',
    sValidator('param', type({ analystType: AnalystDataTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/view/:analystType/:analystDataID',
    sValidator(
      'param',
      type({
        analystType: AnalystDataTypeSchema,
        analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/indexMinimal',
    sValidator(
      'json',
      type({ 'orgc_name?': type(OrganisationNameSchema).or(type(OrganisationNameSchema).array()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
