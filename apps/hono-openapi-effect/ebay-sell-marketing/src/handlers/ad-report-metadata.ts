import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ReportMetadataSchema, ReportMetadatasSchema } from '../components'

export const adReportMetadataHandler = new Hono()
  .get(
    '/ad_report_metadata',
    describeRoute({
      description:
        'This call retrieves information that details the fields used in each of the Promoted Listings reports. Use the returned information to configure the different types of Promoted Listings reports.</br></br>The request for this method does not use a payload or any URI parameters.<br/><br/><span class="tablenote"><b>Note:</b> The reporting of some data related to sales and ad-fees may require a 72-hour (<b>maximum</b>) adjustment period which is often referred to as the <i>Reconciliation Period</i>. Such adjustment periods should, on average, be minimal. However, at any given time, the <b>payments</b> tab may be used to view those amounts that have actually been charged.</span>',
      operationId: 'getReportMetadata',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportMetadatasSchema)),
            },
          },
          description: 'Success',
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
      tags: ['ad_report_metadata'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_report_metadata/:report_type',
    describeRoute({
      description:
        'This call retrieves metadata that details the fields used by a specific Promoted Listings report type. Use the <b>report_type</b> path parameter to indicate metadata to retrieve.<br/><br/>This method does not use a request payload.<br/><br/><span class="tablenote"><b>Note:</b> The reporting of some data related to sales and ad-fees may require a 72-hour (<b>maximum</b>) adjustment period which is often referred to as the <i>Reconciliation Period</i>. Such adjustment periods should, on average, be minimal. However, at any given time, the <b>payments</b> tab may be used to view those amounts that have actually been charged.</span>',
      operationId: 'getReportMetadataForReportType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportMetadataSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '35116': {
                category: 'REQUEST',
                description:
                  "Supplied 'report_type' not found. Valid values are: {supportedReportTypes}.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '35089': {
                category: 'REQUEST',
                description:
                  'You are currently not authorized to access the Promoted Listings Advanced program. Please contact support',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '35001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope'] }],
      tags: ['ad_report_metadata'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
