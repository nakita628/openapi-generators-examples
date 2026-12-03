import { Hono } from 'hono'
import {
  getEventReportsViewEventReportIdHandler,
  postEventReportsAddEventIdHandler,
  postEventReportsEditEventReportIdHandler,
  postEventReportsDeleteEventReportIdHandler,
  postEventReportsDeleteEventReportIdHardDeleteHandler,
  postEventReportsRestoreEventReportIdHandler,
  getEventReportsIndexHandler,
  postEventReportsImportReportFromUrlEventIdHandler,
} from '../routes'

export const eventReportsHandler = new Hono()
  .get(
    '/eventReports/view/:eventReportId',
    getEventReportsViewEventReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventReports/add/:eventId',
    postEventReportsAddEventIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventReports/edit/:eventReportId',
    postEventReportsEditEventReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventReports/delete/:eventReportId',
    postEventReportsDeleteEventReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventReports/delete/:eventReportId/:hardDelete',
    postEventReportsDeleteEventReportIdHardDeleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventReports/restore/:eventReportId',
    postEventReportsRestoreEventReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eventReports/index',
    getEventReportsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventReports/importReportFromUrl/:eventId',
    postEventReportsImportReportFromUrlEventIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
