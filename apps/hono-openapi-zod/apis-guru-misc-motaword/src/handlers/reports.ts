import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const reportsHandler = new Hono()
  .post(
    '/reports/filter',
    describeRoute({
      operationId: 'getFilterContents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FilterContentsSchema) } },
          description: 'Filter contents',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Returns available options for selected timeframe.',
      tags: ['Report'],
    }),
    validator('json', FilterDatesSchema),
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
          content: { 'application/json': { schema: resolver(LanguagePairsReportSchema) } },
          description: 'Language pairs stats for client and vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Language pairs report',
      tags: ['Report'],
    }),
    validator('json', ReportFilterSchema),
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
          content: { 'application/json': { schema: resolver(ProjectListSchema) } },
          description: 'User stats for client and vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Projects report',
      tags: ['Report'],
    }),
    validator('json', ReportFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/qa',
    describeRoute({
      description: 'Generate a QA report for given filter',
      operationId: 'generateQAReport',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QaWarningsSchema) } },
          description: 'List of QA entries',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'MissingParameter',
        },
      },
      summary: 'Generate a QA report for given filter',
      tags: ['Report'],
    }),
    validator('json', QaFilterSchema),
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
          content: { 'application/json': { schema: resolver(UsersReportSchema) } },
          description: 'User stats for client and vendors',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'UserNotFound',
        },
      },
      summary: 'Company users report',
      tags: ['Report'],
    }),
    validator('json', ReportFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
