import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  FilterContentsSchema,
  FilterDatesSchema,
  LanguagePairsReportSchema,
  ProjectListSchema,
  QaFilterSchema,
  QaWarningsSchema,
  ReportFilterSchema,
  UsersReportSchema,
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

export const reportsHandler = new Hono()
  .post(
    '/reports/filter',
    describeRoute({
      operationId: 'getFilterContents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FilterContentsSchema)) },
          },
          description: 'Filter contents',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Returns available options for selected timeframe.',
      tags: ['Report'],
    }),
    validator('json', toStandardSchemaV1(FilterDatesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/language-pairs',
    describeRoute({
      description:
        'View translation reports for each language pair with translations under your account. You can view company-wide language pairs if you have the user permission.',
      operationId: 'getLanguagePairsReport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LanguagePairsReportSchema)) },
          },
          description: 'Language pairs stats for client and vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Language pairs report',
      tags: ['Report'],
    }),
    validator('json', toStandardSchemaV1(ReportFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/projects',
    describeRoute({
      description:
        'View projects under your account, with advanced filtering. You can view company-wide projects if you have the user permission.',
      operationId: 'getProjectsReport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectListSchema)) },
          },
          description: 'User stats for client and vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Projects report',
      tags: ['Report'],
    }),
    validator('json', toStandardSchemaV1(ReportFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/qa',
    describeRoute({
      description: 'Generate a QA report for given filter',
      operationId: 'generateQAReport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QaWarningsSchema)) },
          },
          description: 'List of QA entries',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'MissingParameter',
        },
      },
      summary: 'Generate a QA report for given filter',
      tags: ['Report'],
    }),
    validator('json', toStandardSchemaV1(QaFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/users',
    describeRoute({
      description:
        'View translation reports for each user under your company account. You need the permission to view users in your company.',
      operationId: 'getUsersReport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UsersReportSchema)) },
          },
          description: 'User stats for client and vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Company users report',
      tags: ['Report'],
    }),
    validator('json', toStandardSchemaV1(ReportFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
