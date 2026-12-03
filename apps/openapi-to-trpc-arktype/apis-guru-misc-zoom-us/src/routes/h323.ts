import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const h323Router = t.router({
  getH323Devices: t.procedure
    .input(
      type({
        'page_size?': 'number.integer <= 300',
        'page_number?': 'number.integer',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
          'page_count?': type('number.integer').describe(
            'The number of pages returned for the request made.',
          ),
          'page_number?': type('number.integer').describe(
            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The number of records returned with a single API call.',
          ),
          'total_records?': type('number.integer').describe(
            'The total number of all the records available across pages.',
          ),
        }).describe('Pagination Object.'),
      )
        .and(
          type({
            'devices?': type(
              type(type({ 'id?': type('string').describe('Device ID.') })).and(
                type({
                  encryption: type("'auto' | 'yes' | 'no'").describe(
                    'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                  ),
                  ip: type('string').describe('Device IP.'),
                  name: type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                    )
                    .describe('Device name.'),
                  protocol: type("'H.323' | 'SIP'").describe(
                    'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                  ),
                }).describe('The H.323/SIP device object.'),
              ),
            )
              .array()
              .describe('List of H.323/SIP Device objects.'),
          }),
        )
        .describe('List of H.323/SIP Devices.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postH323Devices: t.procedure
    .input(
      type({
        encryption: type("'auto' | 'yes' | 'no'").describe(
          'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
        ),
        ip: type('string').describe('Device IP.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Device name.'),
        protocol: type("'H.323' | 'SIP'").describe(
          'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
        ),
      }).describe('The H.323/SIP device object.'),
    )
    .output(
      type(type({ 'id?': type('string').describe('Device ID.') })).and(
        type({
          encryption: type("'auto' | 'yes' | 'no'").describe(
            'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          ),
          ip: type('string').describe('Device IP.'),
          name: type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Device name.'),
          protocol: type("'H.323' | 'SIP'").describe(
            'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
          ),
        }).describe('The H.323/SIP device object.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteH323DevicesDeviceId: t.procedure.input(type({ deviceId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchH323DevicesDeviceId: t.procedure
    .input(
      type({
        deviceId: 'string',
        encryption: type("'auto' | 'yes' | 'no'").describe(
          'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
        ),
        ip: type('string').describe('Device IP.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Device name.'),
        protocol: type("'H.323' | 'SIP'").describe(
          'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
