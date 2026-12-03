import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const largedataRouter = t.router({
  postLargedataV4: t.procedure
    .input(
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Large data object description'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Large data object name'),
      }).describe('Data upload creation request'),
    )
    .output(
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
      }).describe('Response to data upload creation request'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DevicesTrackingIdMetadata: t.procedure
    .input(
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        'pageToken?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        count: type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        items: type(
          type({
            'completedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Time when data upload was completed'),
            createdAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Time when data upload was created'),
            dataId: type('string')
              .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Large data object identifier'),
            'description?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Large data object description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Large data object name'),
            numberOfParts: type('number.integer').describe('Number of parts'),
            'size?': type('number.integer >= 0').describe('Total size of the data in bytes'),
            status: type("'preparing' | 'pending' | 'ongoing' | 'completed' | 'failed'").describe(
              'State of the data upload',
            ),
            trackingId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('ID of the device that produced this data'),
          }).describe('Metadata for a large data object'),
        ).array(),
        limit: type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of items as specified in request',
        ),
        'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLargedataV4DataId: t.procedure
    .input(
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
        'abort?': type('boolean').describe('Flag telling if the data upload should be aborted'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLargedataV4DataId: t.procedure
    .input(
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DataIdData: t.procedure
    .input(
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
        'offset?': type('number.integer >= 0').describe(
          'Byte offset to the data to be downloaded (inclusive, starts at zero)',
        ),
        'count?': type('number.integer >= 1 & number.integer <= 10485760').describe(
          'Number of bytes of the data to download',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DataIdMetadata: t.procedure
    .input(
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
      }),
    )
    .output(
      type({
        'completedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time when data upload was completed'),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time when data upload was created'),
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Large data object description'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Large data object name'),
        numberOfParts: type('number.integer').describe('Number of parts'),
        'size?': type('number.integer >= 0').describe('Total size of the data in bytes'),
        status: type("'preparing' | 'pending' | 'ongoing' | 'completed' | 'failed'").describe(
          'State of the data upload',
        ),
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('ID of the device that produced this data'),
      }).describe('Metadata for a large data object'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLargedataV4DataIdParts: t.procedure
    .input(
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
        'pageToken?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        count: type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        items: type(
          type({
            'md5?': type('string')
              .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
              .describe('MD5 digest of the data (hexadecimal representation)'),
            'partNumber?': type('number.integer >= 1 & number.integer <= 10000').describe(
              'Part number for a large data object',
            ),
            'size?': type('number.integer >= 0').describe('Part size in bytes'),
            'status?': type("'pending' | 'ongoing' | 'completed' | 'failed'").describe(
              'State of the data part upload',
            ),
          }).describe('Information about uploaded part'),
        ).array(),
        limit: type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of items as specified in request',
        ),
        'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLargedataV4DataIdPartsPartNumber: t.procedure
    .input(
      type({
        dataId: type('string')
          .and(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .describe('Large data object identifier'),
        partNumber: type('number.integer >= 1 & number.integer <= 10000').describe(
          'Part number for a large data object',
        ),
        'md5?': type('string')
          .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
          .describe('MD5 digest of the data (hexadecimal representation)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
