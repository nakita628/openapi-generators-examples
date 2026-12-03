import { Hono } from 'hono'
import {
  getReportACTPAYINSRunHandler,
  getReportAOELIABILITYRunHandler,
  getReportDPSMSGRunHandler,
  getReportEMPSUMRunHandler,
  getReportGRO2NETRunHandler,
  getReportHOLBALRunHandler,
  getReportJOURNALRunHandler,
  getReportLASTPAYDATERunHandler,
  getReportNETPAYRunHandler,
  getReportNEXTPERIODRunHandler,
  getReportP11SUMRunHandler,
  getReportP32RunHandler,
  getReportP32SUMRunHandler,
  getReportP45RunHandler,
  getReportP60RunHandler,
  getReportPAPDISRunHandler,
  getReportPASSRunHandler,
  getReportPAYDASHBOARDRunHandler,
  getReportPAYSLIP3RunHandler,
  getReportPENLIABILITYRunHandler,
  getReportReportDefinitionIdHandler,
  putReportReportDefinitionIdHandler,
  deleteReportReportDefinitionIdHandler,
  getReportReportDefinitionIdRunHandler,
} from '../routes'

export const reportHandler = new Hono()
  .get(
    '/Report/ACTPAYINS/run',
    getReportACTPAYINSRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/AOELIABILITY/run',
    getReportAOELIABILITYRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/DPSMSG/run',
    getReportDPSMSGRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/EMPSUM/run',
    getReportEMPSUMRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/GRO2NET/run',
    getReportGRO2NETRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/HOLBAL/run',
    getReportHOLBALRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/JOURNAL/run',
    getReportJOURNALRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/LASTPAYDATE/run',
    getReportLASTPAYDATERunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/NETPAY/run',
    getReportNETPAYRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/NEXTPERIOD/run',
    getReportNEXTPERIODRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/P11SUM/run',
    getReportP11SUMRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/P32/run',
    getReportP32RunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/P32SUM/run',
    getReportP32SUMRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/P45/run',
    getReportP45RunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/P60/run',
    getReportP60RunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/PAPDIS/run',
    getReportPAPDISRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/PASS/run',
    getReportPASSRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/PAYDASHBOARD/run',
    getReportPAYDASHBOARDRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/PAYSLIP3/run',
    getReportPAYSLIP3RunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/PENLIABILITY/run',
    getReportPENLIABILITYRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/:ReportDefinitionId',
    getReportReportDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Report/:ReportDefinitionId',
    putReportReportDefinitionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Report/:ReportDefinitionId',
    deleteReportReportDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Report/:ReportDefinitionId/run',
    getReportReportDefinitionIdRunHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
