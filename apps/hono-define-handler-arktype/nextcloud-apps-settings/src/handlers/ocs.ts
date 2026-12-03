import { Hono } from 'hono'
import {
  postOcsV2PhpSettingsApiDeclarativeValueHandler,
  postOcsV2PhpSettingsApiDeclarativeValueSensitiveHandler,
  getOcsV2PhpSettingsApiDeclarativeFormsHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/settings/api/declarative/value',
    postOcsV2PhpSettingsApiDeclarativeValueHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/settings/api/declarative/value-sensitive',
    postOcsV2PhpSettingsApiDeclarativeValueSensitiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/settings/api/declarative/forms',
    getOcsV2PhpSettingsApiDeclarativeFormsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
