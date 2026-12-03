import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
      }),
    ),
    sValidator(
      'json',
      v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/edit/:analystType/:analystDataID',
    sValidator(
      'param',
      v.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    ),
    sValidator(
      'json',
      v.union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analystData/delete/:analystType/:analystDataID',
    sValidator(
      'param',
      v.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/index/:analystType',
    sValidator('param', v.object({ analystType: AnalystDataTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/view/:analystType/:analystDataID',
    sValidator(
      'param',
      v.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: v.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/indexMinimal',
    sValidator(
      'json',
      v.partial(
        v.object({ orgc_name: v.union([OrganisationNameSchema, v.array(OrganisationNameSchema)]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
