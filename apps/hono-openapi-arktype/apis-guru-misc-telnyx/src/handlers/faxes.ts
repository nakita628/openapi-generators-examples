import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'filter[created_at][gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter[created_at][gt]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter[created_at][lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter[created_at][lt]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filter[direction][eq]?': 'string',
        'filter[from][eq]?': 'string',
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page[number]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        connection_id: type('string').describe('The connection ID to send the fax with.'),
        contents: type('File').describe(
          'The file you want to upload. The maximum allowed size is 20 MB.',
        ),
        from: type('string').describe(
          'The phone number, in E.164 format, the fax will be sent from.',
        ),
        'quality?': type('string').describe(
          'The quality of the fax. Can be normal, high, very_high.',
        ),
        'store_media?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Should fax media be stored on temporary URL.'),
        to: type('string').describe(
          'The phone number, in E.164 format, the fax will be sent to or SIP URI.',
        ),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
