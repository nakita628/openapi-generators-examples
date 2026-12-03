import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierReferenceSchema,
  ShieldInformationBarrierReportSchema,
  ShieldInformationBarrierReportBaseSchema,
  ShieldInformationBarrierReportDetailsSchema,
  ShieldInformationBarrierReportsSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { ShieldInformationBarrierReportsModel } from './model'

export const shieldInformationBarrierReports = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShieldInformationBarrierBase: ShieldInformationBarrierBaseSchema,
    ShieldInformationBarrierReference: ShieldInformationBarrierReferenceSchema,
    ShieldInformationBarrierReport: ShieldInformationBarrierReportSchema,
    ShieldInformationBarrierReportBase: ShieldInformationBarrierReportBaseSchema,
    ShieldInformationBarrierReportDetails: ShieldInformationBarrierReportDetailsSchema,
    ShieldInformationBarrierReports: ShieldInformationBarrierReportsSchema,
    UserBase: UserBaseSchema,
  })
  .get('/shield_information_barrier_reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShieldInformationBarrierReportsModel.get_shield_information_barrier_reportsQuery,
    response: {
      200: 'ShieldInformationBarrierReports',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shield information barrier reports'],
      summary: 'List shield information barrier reports',
      description: 'Lists shield information barrier reports.',
      operationId: 'get_shield_information_barrier_reports',
    },
  })
  .post('/shield_information_barrier_reports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ShieldInformationBarrierReference',
    response: {
      201: 'ShieldInformationBarrierReport',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shield information barrier reports'],
      summary: 'Create shield information barrier report',
      description: 'Creates a shield information barrier report for a given barrier.',
      operationId: 'post_shield_information_barrier_reports',
    },
  })
  .get(
    '/shield_information_barrier_reports/:shield_information_barrier_report_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ShieldInformationBarrierReportsModel.get_shield_information_barrier_reports_idParams,
      response: {
        200: 'ShieldInformationBarrierReport',
        404: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Shield information barrier reports'],
        summary: 'Get shield information barrier report by ID',
        description: 'Retrieves a shield information barrier report by its ID.',
        operationId: 'get_shield_information_barrier_reports_id',
      },
    },
  )
