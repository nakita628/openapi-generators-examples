import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssistantMessageSchema,
  CreateSessionDTOSchema,
  DeveloperMessageSchema,
  SessionPaginatedResponseSchema,
  SessionSchema,
  SystemMessageSchema,
  ToolMessageSchema,
  UserMessageSchema,
} from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  getSession: t.procedure
    .input(
      type({
        'id?': 'string',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'assistantId?': 'string',
        'assistantIdAny?': 'string',
        'squadId?': 'string',
        'workflowId?': 'string',
        'numberE164CheckEnabled?': 'boolean',
        'extension?': type('string').narrow(
          (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
        ),
        'assistantOverrides?': 'unknown',
        'squadOverrides?': 'unknown',
        'number?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'sipUri?': 'string',
        'email?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'externalId?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'customerNumberAny?': 'string',
        'idAny?': 'string',
        'phoneNumberId?': 'string',
        'phoneNumberIdAny?': 'string[]',
        'page?': 'number >= 1',
        'sortOrder?': "'ASC' | 'DESC'",
        'sortBy?': "'createdAt' | 'duration' | 'cost'",
        'limit?': 'number >= 0 & number <= 1000',
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(SessionPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSession: t.procedure
    .input(CreateSessionDTOSchema)
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSessionId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('This is the new name for the session. Maximum length is 40 characters.'),
        'status?': type("'active' | 'completed'").describe(
          'This is the new status for the session.',
        ),
        'expirationSeconds?': type('number >= 60 & number <= 2592000').describe(
          'Session expiration time in seconds. Defaults to 24 hours (86400 seconds) if not set.',
        ),
        'messages?': type(
          type(
            type(
              type(type(SystemMessageSchema).or(UserMessageSchema)).or(AssistantMessageSchema),
            ).or(ToolMessageSchema),
          ).or(DeveloperMessageSchema),
        )
          .array()
          .describe('This is the updated array of chat messages.'),
      }),
    )
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
