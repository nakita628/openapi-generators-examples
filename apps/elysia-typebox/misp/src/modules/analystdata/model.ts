import { t, type UnwrapSchema } from 'elysia'
import {
  AnalystNoteSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
  MinimalAnalystDataSchema,
  MinimalAnalystDataEmptySchema,
  OrganisationNameSchema,
} from '../../components/schemas'

export const AnalystdataModel = {
  addAnalystDataParams: t.Object({
    analystType: t.UnionEnum(['Note', 'Opinion', 'Relationship'], { default: undefined }),
    analystObjectUUID: t.String({
      format: 'uuid',
      example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b',
    }),
    analystObjectType: t.UnionEnum(
      [
        'Attribute',
        'Event',
        'EventReport',
        'GalaxyCluster',
        'Galaxy',
        'Object',
        'Note',
        'Opinion',
        'Relationship',
        'Organisation',
        'SharingGroup',
      ],
      { default: undefined },
    ),
  }),
  addAnalystDataBody: t.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
  addAnalystDataResponse200: t.Union([
    AnalystNoteSchema,
    AnalystOpinionSchema,
    AnalystRelationshipSchema,
  ]),
  editAnalystDataParams: t.Object({
    analystType: t.UnionEnum(['Note', 'Opinion', 'Relationship'], { default: undefined }),
    analystDataID: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  editAnalystDataBody: t.Union([
    AnalystNoteSchema,
    AnalystOpinionSchema,
    AnalystRelationshipSchema,
  ]),
  editAnalystDataResponse200: t.Union([
    AnalystNoteSchema,
    AnalystOpinionSchema,
    AnalystRelationshipSchema,
  ]),
  deleteAnalystDataParams: t.Object({
    analystType: t.UnionEnum(['Note', 'Opinion', 'Relationship'], { default: undefined }),
    analystDataID: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteAnalystDataResponse200: t.Object({
    message: t.Optional(t.String({ example: 'Analyst Note deleted.' })),
  }),
  indexAnalystDataParams: t.Object({
    analystType: t.UnionEnum(['Note', 'Opinion', 'Relationship'], { default: undefined }),
  }),
  indexAnalystDataResponse200: t.Array(
    t.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
  ),
  getAnalystDataByIdParams: t.Object({
    analystType: t.UnionEnum(['Note', 'Opinion', 'Relationship'], { default: undefined }),
    analystDataID: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  getAnalystDataByIdResponse200: t.Union([
    AnalystNoteSchema,
    AnalystOpinionSchema,
    AnalystRelationshipSchema,
  ]),
  indexMinimalAnalystDataBody: t.Object({
    orgc_name: t.Optional(t.Union([OrganisationNameSchema, t.Array(OrganisationNameSchema)])),
  }),
  indexMinimalAnalystDataResponse200: t.Union([
    MinimalAnalystDataSchema,
    MinimalAnalystDataEmptySchema,
  ]),
} as const

export type AnalystdataModel = {
  [k in keyof typeof AnalystdataModel]: UnwrapSchema<(typeof AnalystdataModel)[k]>
}
