import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'filter[created_at][gte]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
          'filter[created_at][gt]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
          'filter[created_at][lte]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
          'filter[created_at][lt]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-02-02T22:25:27.521992Z'] }),
          ),
          'filter[direction][eq]': v.pipe(v.string(), v.metadata({ examples: ['inbound'] })),
          'filter[from][eq]': v.pipe(v.string(), v.metadata({ examples: ['+13127367276'] })),
          'page[size]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [2] }),
          ),
          'page[number]': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [2] }),
          ),
        }),
      ),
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
      v.object({
        connection_id: v.pipe(
          v.string(),
          v.description('The connection ID to send the fax with.'),
          v.metadata({ examples: ['234423'] }),
        ),
        contents: v.pipe(
          v.file(),
          v.description('The file you want to upload. The maximum allowed size is 20 MB.'),
        ),
        from: v.pipe(
          v.string(),
          v.description('The phone number, in E.164 format, the fax will be sent from.'),
          v.metadata({ examples: ['+13125790015'] }),
        ),
        quality: v.pipe(
          v.optional(v.string(), 'high'),
          v.description('The quality of the fax. Can be normal, high, very_high.'),
          v.metadata({ examples: ['high'] }),
        ),
        store_media: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Should fax media be stored on temporary URL.'),
        ),
        to: v.pipe(
          v.string(),
          v.description('The phone number, in E.164 format, the fax will be sent to or SIP URI.'),
          v.metadata({ examples: ['+13127367276'] }),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
