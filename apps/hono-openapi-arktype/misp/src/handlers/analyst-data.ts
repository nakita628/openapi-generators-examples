import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
  AnalystDataResponseResponse,
  DeleteAnalystDataResponseResponse,
  AnalystDataListResponseResponse,
  MinimalAnalystDataResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const analystDataHandler = new Hono()
  .post(
    '/analystData/add/:analystType/:analystObjectUUID/:analystObjectType',
    describeRoute({
      summary: 'Add analyst data',
      operationId: 'addAnalystData',
      tags: ['Analyst Data'],
      responses: {
        '200': AnalystDataResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        analystType: AnalystDataTypeSchema,
        analystObjectUUID: UUIDSchema,
        analystObjectType: AnalystObjectTypeSchema,
      }),
    ),
    validator(
      'json',
      type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analystData/edit/:analystType/:analystDataID',
    describeRoute({
      summary: 'Edit analyst data',
      operationId: 'editAnalystData',
      tags: ['Analyst Data'],
      responses: {
        '200': AnalystDataResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        analystType: AnalystDataTypeSchema,
        analystDataID: type(AnalystDataIDSchema).or(UUIDSchema),
      }),
    ),
    validator(
      'json',
      type(type(AnalystNoteSchema).or(AnalystOpinionSchema)).or(AnalystRelationshipSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analystData/delete/:analystType/:analystDataID',
    describeRoute({
      summary: 'Delete Analyst data',
      operationId: 'deleteAnalystData',
      tags: ['Analyst Data'],
      responses: {
        '200': DeleteAnalystDataResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List Analyst data',
      operationId: 'indexAnalystData',
      tags: ['Analyst Data'],
      responses: {
        '200': AnalystDataListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', type({ analystType: AnalystDataTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analystData/view/:analystType/:analystDataID',
    describeRoute({
      summary: 'Get Analyst Data by ID',
      operationId: 'getAnalystDataById',
      tags: ['Analyst Data'],
      responses: {
        '200': AnalystDataResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'List minimal Analyst data',
      operationId: 'indexMinimalAnalystData',
      tags: ['Analyst Data'],
      responses: {
        '200': MinimalAnalystDataResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'json',
      type({ 'orgc_name?': type(OrganisationNameSchema).or(type(OrganisationNameSchema).array()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
