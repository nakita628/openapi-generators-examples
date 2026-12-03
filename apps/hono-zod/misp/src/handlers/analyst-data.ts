import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
      }),
    ),
    sValidator('json', z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/edit/:analystType/:analystDataID',
    sValidator(
      'param',
      z.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: z.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    ),
    sValidator('json', z.xor([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analystData/delete/:analystType/:analystDataID',
    sValidator(
      'param',
      z.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: z.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/index/:analystType',
    sValidator('param', z.object({ analystType: AnalystDataTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/view/:analystType/:analystDataID',
    sValidator(
      'param',
      z.object({
        analystType: AnalystDataTypeSchema,
        analystDataID: z.union([AnalystDataIDSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/indexMinimal',
    sValidator(
      'json',
      z.object({
        orgc_name: z.xor([OrganisationNameSchema, z.array(OrganisationNameSchema)]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
