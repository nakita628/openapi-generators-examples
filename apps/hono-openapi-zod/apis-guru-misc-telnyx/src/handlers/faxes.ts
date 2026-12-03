import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SendFaxRequestSchema,
  GenericErrorResponseResponse,
  GetFaxResponseResponse,
  ListFaxesResponseResponse,
  NotFoundResponseResponse,
  RefreshFaxResponseResponse,
  SendFaxResponseResponse,
} from '../components'

export const faxesHandler = new Hono()
  .get(
    '/faxes',
    describeRoute({
      description: '',
      operationId: 'ListFaxes',
      responses: { '200': ListFaxesResponseResponse, default: GenericErrorResponseResponse },
      summary: 'View a list of faxes',
      tags: ['Programmable Fax Commands'],
    }),
    validator(
      'query',
      z.object({
        'filter[created_at][gte]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][gt]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][lte]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[created_at][lt]': z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-02-02T22:25:27.521992Z'] })
          .exactOptional(),
        'filter[direction][eq]': z
          .string()
          .meta({ examples: ['inbound'] })
          .exactOptional(),
        'filter[from][eq]': z
          .string()
          .meta({ examples: ['+13127367276'] })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faxes',
    describeRoute({
      description: '',
      operationId: 'SendFax',
      responses: { '202': SendFaxResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send a fax',
      tags: ['Programmable Fax Commands'],
    }),
    validator('json', SendFaxRequestSchema),
    validator(
      'form',
      z.object({
        connection_id: z
          .string()
          .meta({ description: 'The connection ID to send the fax with.', examples: ['234423'] }),
        contents: z
          .file()
          .meta({ description: 'The file you want to upload. The maximum allowed size is 20 MB.' }),
        from: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent from.',
            examples: ['+13125790015'],
          }),
        quality: z
          .string()
          .default('high')
          .meta({
            description: 'The quality of the fax. Can be normal, high, very_high.',
            examples: ['high'],
          })
          .exactOptional(),
        store_media: z
          .stringbool()
          .default(false)
          .meta({ description: 'Should fax media be stored on temporary URL.' })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
            examples: ['+13127367276'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/faxes/:id',
    describeRoute({
      operationId: 'ViewFax',
      responses: { '200': GetFaxResponseResponse, default: GenericErrorResponseResponse },
      summary: 'View a fax',
      tags: ['Programmable Fax Commands'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/faxes/:id',
    describeRoute({
      operationId: 'DeleteFax',
      responses: {
        '204': { description: 'The resource was deleted successfully.' },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete a fax',
      tags: ['Programmable Fax Commands'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/faxes/:id/actions/refresh',
    describeRoute({
      description: "Refreshes the inbound fax's media_url when it has expired",
      operationId: 'RefreshFax',
      responses: {
        '200': RefreshFaxResponseResponse,
        '404': NotFoundResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Refresh a fax',
      tags: ['Programmable Fax Commands'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
