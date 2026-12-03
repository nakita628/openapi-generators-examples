import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          analystType: AnalystDataTypeSchema,
          analystObjectUUID: UUIDSchema,
          analystObjectType: AnalystObjectTypeSchema,
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          analystType: AnalystDataTypeSchema,
          analystDataID: Type.Union([AnalystDataIDSchema, UUIDSchema]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([AnalystNoteSchema, AnalystOpinionSchema, AnalystRelationshipSchema]),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          analystType: AnalystDataTypeSchema,
          analystDataID: Type.Union([AnalystDataIDSchema, UUIDSchema]),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ analystType: AnalystDataTypeSchema }))),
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
      toStandardSchemaV1(
        Type.Object({
          analystType: AnalystDataTypeSchema,
          analystDataID: Type.Union([AnalystDataIDSchema, UUIDSchema]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          orgc_name: Type.Optional(
            Type.Union([OrganisationNameSchema, Type.Array(OrganisationNameSchema)]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
