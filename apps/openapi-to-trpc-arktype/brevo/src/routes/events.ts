import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchAcceptedResponseSchema, GetEventsListSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        'contact_id?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
        'event_name?': 'string[]',
        'object_type?': 'string[]',
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(GetEventsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents: t.procedure
    .input(
      type({
        'contact_properties?': type({ '[string]': 'string | number | boolean' }).describe(
          'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
        ),
        'event_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
        ),
        event_name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
          ),
        'event_properties?': type({
          '[string]': type(type(type(type('string').or('number')).or('boolean')).or(type({}))).or(
            'unknown[]',
          ),
        }).describe(
          'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field types are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50KB.',
        ),
        identifiers: type({
          'contact_id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
            ),
          'email_id?': type('string').describe('Email Id associated with the event'),
          'ext_id?': type('string').describe('ext_id associated with the event'),
          'landline_number_id?': type('string').describe(
            'landline_number associated with the event',
          ),
          'phone_id?': type('string').describe('SMS associated with the event'),
          'whatsapp_id?': type('string').describe('whatsapp associated with the event'),
        })
          .narrow((data) => Object.keys(data).length >= 1)
          .describe(
            'Identifies the contact associated with the event. At least one identifier is required.',
          ),
        'object?': type({
          'identifiers?': type({
            'ext_id?': type('string').describe('External object ID'),
            'id?': type('string').describe('Internal object ID'),
          }).describe('Identifiers for the object.'),
          'type?': type('string').describe('Type of object (e.g., subscription, vehicle, etc.)'),
        }).describe(
          'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsBatch: t.procedure
    .input(
      type({
        events: type(
          type({
            'contact_properties?': type({ '[string]': 'string | number.integer' }).describe(
              'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
            ),
            'event_date?': type('string').describe(
              'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
            ),
            event_name: type('string').describe(
              'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
            ),
            'event_properties?': type({
              '[string]': type(type(type('string').or('number.integer')).or(type({}))).or(
                'unknown[]',
              ),
            }).describe(
              'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field type are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50Kb.',
            ),
            identifiers: type({
              'contact_id?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                ),
              'email_id?': type('string').describe('Email Id associated with the event'),
              'ext_id?': type('string').describe('ext_id associated with the event'),
              'landline_number_id?': type('string').describe(
                'landline_number associated with the event',
              ),
              'phone_id?': type('string').describe('SMS associated with the event'),
              'whatsapp_id?': type('string').describe('whatsapp associated with the event'),
            })
              .narrow((data) => Object.keys(data).length >= 1)
              .describe(
                'Identifies the contact associated with the event. At least one identifier is required.',
              ),
            'object?': type({
              'identifiers?': type({
                'ext_id?': type('string').describe('External object ID'),
                'id?': type('string').describe('Internal object ID'),
              }).describe('Identifiers for the object.'),
              'type?': type('string').describe(
                'Type of object (e.g., subscription, vehicle, etc.)',
              ),
            }).describe(
              'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
            ),
          }),
        ).array(),
      }),
    )
    .output(BatchAcceptedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
