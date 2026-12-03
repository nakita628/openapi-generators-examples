import { t, type UnwrapSchema } from 'elysia'
import { UsageSchema } from '../../components/schemas'

export const IssuesModel = {
  get_issuesResponse200: t.Object({}),
  clear_issuesResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
} as const

export type IssuesModel = { [k in keyof typeof IssuesModel]: UnwrapSchema<(typeof IssuesModel)[k]> }
