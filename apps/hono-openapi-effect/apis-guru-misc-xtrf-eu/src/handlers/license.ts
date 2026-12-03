import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { GetLicenseResultSchema } from '../components'

export const licenseHandler = new Hono()
  .get(
    '/license',
    describeRoute({
      description: 'Returns license content.',
      operationId: 'getLicense',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/license/getLicense.json#responseBody',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetLicenseResultSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns license content.',
      tags: ['License'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/license/refresh',
    describeRoute({
      description:
        'Refreshes license content. This method returns OK immediately and license is refreshed asynchronously. It takes a while (usually a few seconds) for the license to be actually refreshed.',
      operationId: 'refresh',
      responses: { '204': { description: 'Success' } },
      summary: 'Refreshes license content.',
      tags: ['License'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
