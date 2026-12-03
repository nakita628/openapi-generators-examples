import { Hono } from 'hono'
import {
  postAppstoreV1ApplicationChargesJsonHandler,
  deleteAppstoreV1InstallationJsonHandler,
  postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonHandler,
  getAppstoreV1ScriptTagsJsonHandler,
  postAppstoreV1ScriptTagsJsonHandler,
  getAppstoreV1ScriptTagsScriptTagIdJsonHandler,
  putAppstoreV1ScriptTagsScriptTagIdJsonHandler,
  deleteAppstoreV1ScriptTagsScriptTagIdJsonHandler,
} from '../routes'

export const appstoreHandler = new Hono()
  .post(
    '/appstore/v1/application_charges.json',
    postAppstoreV1ApplicationChargesJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/appstore/v1/installation.json',
    deleteAppstoreV1InstallationJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appstore/v1/recurring_application_charges/:recurringApplicationChargeId/usage_charges.json',
    postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/appstore/v1/script_tags.json',
    getAppstoreV1ScriptTagsJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/appstore/v1/script_tags.json',
    postAppstoreV1ScriptTagsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/appstore/v1/script_tags/:scriptTagId.json',
    getAppstoreV1ScriptTagsScriptTagIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/appstore/v1/script_tags/:scriptTagId.json',
    putAppstoreV1ScriptTagsScriptTagIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/appstore/v1/script_tags/:scriptTagId.json',
    deleteAppstoreV1ScriptTagsScriptTagIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
