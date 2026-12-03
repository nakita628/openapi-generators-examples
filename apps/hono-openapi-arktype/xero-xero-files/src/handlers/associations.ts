import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssociationSchema } from '../components'

export const associationsHandler = new Hono()
  .get(
    '/Associations/:ObjectId',
    describeRoute({
      security: [{ OAuth2: ['files', 'files.read'] }],
      tags: ['Files'],
      summary: 'Retrieves an association object using a unique object ID',
      operationId: 'getAssociationsByObject',
      description: 'By passing in the appropriate options, you can retrieve an association',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(type(AssociationSchema).array()),
              example:
                '[ { "SendWithObject":false, "Name":"testfile.pdf", "Size":12357, "CreatedDateUtc":"2020-12-10T01:22:00.0000000", "AssociationDateUtc":"2020-12-10T01:22:00.0000000", "FileId":"6beccb4a-0d7d-4518-93f3-e0cd1dccb254", "ObjectId":"1270bf7c-5d18-473a-9231-1e36c4bd33ed", "ObjectType":"Business", "ObjectGroup":"Contact" } ]',
            },
          },
        },
      },
    }),
    validator('param', type({ ObjectId: 'string.uuid' })),
    validator(
      'query',
      type({
        'pagesize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sort?': "'Name' | 'Size' | 'CreatedDateUtc' | 'AssociationDateUtc'",
        'direction?': "'ASC' | 'DESC'",
      }),
    ),
    validator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Associations/Count',
    describeRoute({
      security: [{ OAuth2: ['files', 'files.read'] }],
      tags: ['Files'],
      summary: 'Retrieves a count of associations for a list of objects.',
      operationId: 'getAssociationsCount',
      description:
        'By passing in the appropriate options, you can retrieve the association count for objects',
      responses: {
        '200': {
          description: 'A dictionary of the object Ids and associations count',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ObjectIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
    validator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
