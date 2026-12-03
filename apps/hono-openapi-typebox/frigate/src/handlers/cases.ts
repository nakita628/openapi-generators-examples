import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ExportCaseCreateBodySchema,
  ExportCaseModelSchema,
  ExportCaseUpdateBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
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

export const casesHandler = new Hono()
  .get(
    '/cases',
    describeRoute({
      tags: ['Export'],
      summary: 'Get export cases',
      description:
        '**Access:** Any authenticated user.\n\nGets all export cases from the database.',
      operationId: 'get_export_cases_cases_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ExportCaseModelSchema))),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cases',
    describeRoute({
      tags: ['Export'],
      summary: 'Create export case',
      description: '**Access:** Admin role required.\n\nCreates a new export case.',
      operationId: 'create_export_case_cases_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportCaseModelSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('json', toStandardSchemaV1(ExportCaseCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cases/:case_id',
    describeRoute({
      tags: ['Export'],
      summary: 'Get a single export case',
      description: '**Access:** Any authenticated user.\n\nGets a specific export case by ID.',
      operationId: 'get_export_case_cases__case_id__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportCaseModelSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ case_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cases/:case_id',
    describeRoute({
      tags: ['Export'],
      summary: 'Delete export case',
      description:
        '**Access:** Admin role required.\n\nDeletes an export case.\n    Exports that reference this case will have their export_case set to null.',
      operationId: 'delete_export_case_cases__case_id__delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericResponseSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ case_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delete_exports: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cases/:case_id',
    describeRoute({
      tags: ['Export'],
      summary: 'Update export case',
      description: '**Access:** Admin role required.\n\nUpdates an existing export case.',
      operationId: 'update_export_case_cases__case_id__patch',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericResponseSchema)) },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ case_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ExportCaseUpdateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cases/:case_id/download',
    describeRoute({
      tags: ['Export'],
      summary: 'Download export case as zip',
      description:
        "**Access:** Any authenticated user.\n\nStreams a zip archive containing every completed export's mp4 for the given case.",
      operationId: 'download_export_case_cases__case_id__download_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ case_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
