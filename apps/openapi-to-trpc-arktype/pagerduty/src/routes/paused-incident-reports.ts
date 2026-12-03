import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const pausedIncidentReportsRouter = t.router({
  getPausedIncidentReportsAlerts: t.procedure
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'service_id?': 'string',
        'suspended_by?': "'auto_pause' | 'rules'",
      }),
    )
    .output(
      type({
        'paused_incident_reporting_alerts?': type({
          'since?': type('string').describe(
            'The start of the date range over which the report data is represented.',
          ),
          'until?': type('string').describe(
            'The end of the date range over which the report data is represented.',
          ),
          'triggered_after_pause_alerts?': type(
            type({
              'id?': type('string').describe('The Alert ID'),
              'service_id?': type('string').describe("The Alert's Service ID"),
              'created_at?': type('string').describe('The date/time the Alert was created'),
            }),
          )
            .array()
            .describe('An array of Alerts that were triggered after being paused.'),
          'resolved_after_pause_alerts?': type(
            type({
              'id?': type('string').describe('The Alert ID'),
              'service_id?': type('string').describe("The Alert's Service ID"),
              'created_at?': type('string').describe('The date/time the Alert was created'),
            }),
          )
            .array()
            .describe('An array of Alerts that were resolved after being paused.'),
        }).describe(
          'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPausedIncidentReportsCounts: t.procedure
    .input(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'service_id?': 'string',
        'suspended_by?': "'auto_pause' | 'rules'",
      }),
    )
    .output(
      type({
        'paused_incident_reporting_counts?': type({
          'since?': type('string').describe(
            'The start of the date range over which the report data is represented.',
          ),
          'until?': type('string').describe(
            'The end of the date range over which the report data is represented.',
          ),
          'paused_count?': type('number').describe(
            'The total number of paused Alerts for the Account or Servce.',
          ),
          'triggered_after_pause_count?': type('number').describe(
            'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
          ),
          'resolved_after_pause_count?': type('number').describe(
            'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
          ),
        }).describe(
          'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
