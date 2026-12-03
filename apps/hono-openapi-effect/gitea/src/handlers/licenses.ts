import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LicenseTemplateInfoResponse,
  LicenseTemplateListResponse,
  ErrorResponse,
} from '../components'

export const licensesHandler = new Hono()
  .get(
    '/licenses',
    describeRoute({
      operationId: 'listLicenseTemplates',
      responses: { '200': LicenseTemplateListResponse },
      summary: 'Returns a list of all license templates',
      tags: ['miscellaneous'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licenses/:name',
    describeRoute({
      operationId: 'getLicenseTemplateInfo',
      responses: { '200': LicenseTemplateInfoResponse, default: ErrorResponse },
      summary: 'Returns information about a license template',
      tags: ['miscellaneous'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
