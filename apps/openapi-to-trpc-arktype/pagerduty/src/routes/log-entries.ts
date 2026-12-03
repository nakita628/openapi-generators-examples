import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcknowledgeLogEntrySchema,
  AnnotateLogEntrySchema,
  AssignLogEntrySchema,
  DelegateLogEntrySchema,
  EscalateLogEntrySchema,
  ExhaustEscalationPathLogEntrySchema,
  NotifyLogEntrySchema,
  PaginationSchema,
  ReachAckLimitLogEntrySchema,
  ReachTriggerLimitLogEntrySchema,
  RepeatEscalationPathLogEntrySchema,
  ResolveLogEntrySchema,
  SnoozeLogEntrySchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
} from '../components'

const t = initTRPC.create()

export const logEntriesRouter = t.router({
  getLogEntries: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'time_zone?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_overview?': 'boolean',
        'include[]?': "'incidents' | 'services' | 'channels' | 'teams'",
        'team_ids[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({
          log_entries: type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(AcknowledgeLogEntrySchema).or(AnnotateLogEntrySchema),
                                    ).or(AssignLogEntrySchema),
                                  ).or(DelegateLogEntrySchema),
                                ).or(EscalateLogEntrySchema),
                              ).or(ExhaustEscalationPathLogEntrySchema),
                            ).or(NotifyLogEntrySchema),
                          ).or(ReachAckLimitLogEntrySchema),
                        ).or(ReachTriggerLimitLogEntrySchema),
                      ).or(RepeatEscalationPathLogEntrySchema),
                    ).or(ResolveLogEntrySchema),
                  ).or(SnoozeLogEntrySchema),
                ).or(TriggerLogEntrySchema),
              ).or(UnacknowledgeLogEntrySchema),
            ).or(UrgencyChangeLogEntrySchema),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogEntriesId: t.procedure
    .input(
      type({
        'time_zone?': 'string',
        id: 'string',
        'include[]?': "'incidents' | 'services' | 'channels' | 'teams'",
      }),
    )
    .output(
      type({
        log_entry: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(type(AcknowledgeLogEntrySchema).or(AnnotateLogEntrySchema)).or(
                                  AssignLogEntrySchema,
                                ),
                              ).or(DelegateLogEntrySchema),
                            ).or(EscalateLogEntrySchema),
                          ).or(ExhaustEscalationPathLogEntrySchema),
                        ).or(NotifyLogEntrySchema),
                      ).or(ReachAckLimitLogEntrySchema),
                    ).or(ReachTriggerLimitLogEntrySchema),
                  ).or(RepeatEscalationPathLogEntrySchema),
                ).or(ResolveLogEntrySchema),
              ).or(SnoozeLogEntrySchema),
            ).or(TriggerLogEntrySchema),
          ).or(UnacknowledgeLogEntrySchema),
        ).or(UrgencyChangeLogEntrySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogEntriesIdChannel: t.procedure
    .input(
      type({
        id: 'string',
        channel: type({
          details: type('string').describe('New channel details'),
          type: type("'web_trigger' | 'mobile'").describe(
            'Channel type. Cannot be changed and must match the present value.',
          ),
        }).describe('The parameters to update.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
