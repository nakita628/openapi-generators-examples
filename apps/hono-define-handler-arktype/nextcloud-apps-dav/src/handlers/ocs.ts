import { Hono } from 'hono'
import {
  postOcsV2PhpAppsDavApiV1DirectHandler,
  getOcsV2PhpAppsDavApiV1FederatedCalendarsPendingHandler,
  postOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdHandler,
  deleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdHandler,
  getOcsV2PhpAppsDavApiV1EventsUpcomingHandler,
  getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNowHandler,
  getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler,
  postOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler,
  deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler,
  postOcsV2PhpCalendarExportHandler,
  postOcsV2PhpCalendarImportHandler,
  postOcsV2PhpContactsImportHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/apps/dav/api/v1/direct',
    postOcsV2PhpAppsDavApiV1DirectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending',
    getOcsV2PhpAppsDavApiV1FederatedCalendarsPendingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/:id',
    postOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/:id',
    deleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/events/upcoming',
    getOcsV2PhpAppsDavApiV1EventsUpcomingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId/now',
    getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNowHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId',
    getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId',
    postOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId',
    deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/calendar/export',
    postOcsV2PhpCalendarExportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/calendar/import',
    postOcsV2PhpCalendarImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/contacts/import',
    postOcsV2PhpContactsImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
