import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  VendorSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const vendorsHandler = new Hono()
  .get(
    '/vendors',
    describeRoute({
      tags: ['Vendors'],
      operationId: 'listVendors',
      description:
        'List all vendors.\n\nA PagerDuty Vendor represents a specific type of integration. AWS Cloudwatch, Splunk, Datadog are all examples of vendors\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#vendors)\n\nScoped OAuth requires: `vendors.read`\n',
      summary: 'List vendors',
      responses: {
        '200': {
          description: 'A paginated array of vendors.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(PaginationSchema, z.object({ vendors: z.array(VendorSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    vendors: [
                      {
                        id: 'PZQ6AUS',
                        type: 'vendor',
                        summary: 'Amazon CloudWatch',
                        self: 'https://api.pagerduty.com/vendors/PZQ6AUS',
                        name: 'Amazon CloudWatch',
                        website_url: 'https://aws.amazon.com/cloudwatch',
                        logo_url: 'https://s3.amazonaws.com/pdpartner/cloudwatch_large.png',
                        thumbnail_url: 'https://s3.amazonaws.com/pdpartner/cloudwatch_thumb.png',
                        description:
                          'Amazon Web Services CloudWatch provides monitoring for AWS cloud resources and customer-run applications. AWS can collect data, gain insight, and alert users to fix problems within applications and organizations. AWS CloudWatch gives system-wide visibility into resource utilization and notifications can be set for when any metrics cross a specified threshold.',
                        integration_guide_url:
                          'http://www.pagerduty.com/docs/guides/aws-cloudwatch-integration-guide/',
                      },
                    ],
                    limit: 25,
                    offset: 0,
                    more: false,
                    total: null,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendors/:id',
    describeRoute({
      tags: ['Vendors'],
      operationId: 'getVendor',
      description:
        'Get details about one specific vendor.\n\nA PagerDuty Vendor represents a specific type of integration. AWS Cloudwatch, Splunk, Datadog are all examples of vendors\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#vendors)\n\nScoped OAuth requires: `vendors.read`\n',
      summary: 'Get a vendor',
      responses: {
        '200': {
          description: 'The vendor requested',
          content: {
            'application/json': {
              schema: resolver(z.object({ vendor: z.array(VendorSchema) })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    vendor: [
                      {
                        id: 'PZQ6AUS',
                        type: 'vendor',
                        summary: 'Amazon CloudWatch',
                        self: 'https://api.pagerduty.com/vendors/PZQ6AUS',
                        name: 'Amazon CloudWatch',
                        website_url: 'https://aws.amazon.com/cloudwatch',
                        logo_url: 'https://s3.amazonaws.com/pdpartner/cloudwatch_large.png',
                        thumbnail_url: 'https://s3.amazonaws.com/pdpartner/cloudwatch_thumb.png',
                        description:
                          'Amazon Web Services CloudWatch provides monitoring for AWS cloud resources and customer-run applications. AWS can collect data, gain insight, and alert users to fix problems within applications and organizations. AWS CloudWatch gives system-wide visibility into resource utilization and notifications can be set for when any metrics cross a specified threshold.',
                        integration_guide_url:
                          'http://www.pagerduty.com/docs/guides/aws-cloudwatch-integration-guide/',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
