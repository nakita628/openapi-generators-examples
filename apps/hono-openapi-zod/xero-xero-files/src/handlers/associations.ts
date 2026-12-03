import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.array(AssociationSchema)),
              example:
                '[ { "SendWithObject":false, "Name":"testfile.pdf", "Size":12357, "CreatedDateUtc":"2020-12-10T01:22:00.0000000", "AssociationDateUtc":"2020-12-10T01:22:00.0000000", "FileId":"6beccb4a-0d7d-4518-93f3-e0cd1dccb254", "ObjectId":"1270bf7c-5d18-473a-9231-1e36c4bd33ed", "ObjectType":"Business", "ObjectGroup":"Contact" } ]',
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ ObjectId: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
    ),
    validator(
      'query',
      z.object({
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        sort: z
          .enum(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc'])
          .default('CreatedDateUtc')
          .meta({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc'] })
          .exactOptional(),
        direction: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'] })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'xero-tenant-id': z.string() })),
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
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({})
                  .meta({
                    examples: [
                      '{ "19d4fc59-e799-410f-912b-03d4ab294d73": 2, "82195976-5175-45d4-926e-807ff10892e7": 1, "a8547af2-2900-4879-98b8-f1a780c78feb": 0}',
                    ],
                  }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ObjectIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid().meta({ examples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'] })),
        ),
      }),
    ),
    validator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
