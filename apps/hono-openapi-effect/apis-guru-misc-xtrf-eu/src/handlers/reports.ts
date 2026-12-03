import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ImportResultDTOSchema, ReportResultDTOSchema } from '../components'

export const reportsHandler = new Hono()
  .post(
    '/reports/export/xml',
    describeRoute({
      description: 'Exports reports definition to XML.',
      operationId: 'exportToXML',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/reports/exportToXML.json#responseBody',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ReportResultDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Exports reports definition to XML.',
      tags: ['Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/import/xml',
    describeRoute({
      description:
        'Imports a report definition from an XML using a file token. To obtain the token, you first need to upload a temporary XML file, as specified in the Files section. Note that the name of the imported report must be unique.',
      operationId: 'importFromXML',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/reports/importFromXML.json#responseBody',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ImportResultDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Imports reports definition from XML.',
      tags: ['Reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reports/:reportId',
    describeRoute({
      description: 'Removes a report.',
      operationId: 'delete_11',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a report.',
      tags: ['Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/:reportId/duplicate',
    describeRoute({
      description: 'Duplicates a report.',
      operationId: 'duplicate_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Duplicates a report.',
      tags: ['Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/reports/:reportId/preferred',
    describeRoute({
      description: 'Marks report as preferred or not.',
      operationId: 'setPreferred',
      responses: { '204': { description: 'Success' } },
      summary: 'Marks report as preferred or not.',
      tags: ['Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:reportId/result/csv',
    describeRoute({
      description: 'Generates CSV content for a report.',
      operationId: 'generateCSV',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/reports//generateCSV.json#responseBody',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ReportResultDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Generates CSV content for a report.',
      tags: ['Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:reportId/result/printerFriendly',
    describeRoute({
      description: 'Generates printer friendly content for a report.',
      operationId: 'generatePrinterFriendly',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/reports//generatePrinterFriendly.json#responseBody',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ReportResultDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Generates printer friendly content for a report.',
      tags: ['Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
