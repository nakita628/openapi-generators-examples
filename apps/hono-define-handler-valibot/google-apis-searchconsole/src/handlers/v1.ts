import { Hono } from 'hono'
import {
  postV1UrlInspectionIndexInspectHandler,
  postV1UrlTestingToolsMobileFriendlyTestRunHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/urlInspection/index:inspect',
    postV1UrlInspectionIndexInspectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/urlTestingTools/mobileFriendlyTest:run',
    postV1UrlTestingToolsMobileFriendlyTestRunHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
