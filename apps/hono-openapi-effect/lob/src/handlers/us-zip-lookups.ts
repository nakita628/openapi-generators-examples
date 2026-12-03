import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { Zip5Schema, ZipLookupsErrorResponse, ZipLookupsResponse } from '../components'

export const usZipLookupsHandler = new Hono().post(
  '/us_zip_lookups',
  describeRoute({
    operationId: 'zip_lookup',
    summary: 'Lookups',
    description: 'Returns information about a ZIP code',
    tags: ['Zip Lookups'],
    responses: { '200': ZipLookupsResponse, default: ZipLookupsErrorResponse },
  }),
  validator('json', Schema.toStandardSchemaV1(Zip5Schema)),
  validator('form', Schema.toStandardSchemaV1(Zip5Schema)),
  (c) => { throw new Error('Not implemented') },
)
