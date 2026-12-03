import { t, type UnwrapSchema } from 'elysia'

export const ImportsModel = {
  importsPcapCreateBody: t.Form({
    file: t.File(),
    override_to_current_time: t.Optional(
      t.UnionEnum(['true', 'false', '1', '0', 'on', 'off'], {
        description:
          'When "true" / "1" / "on", packet timestamps are remapped so the first SIP frame is "now" and later frames keep the same deltas as in the capture.\n',
        default: undefined,
      }),
    ),
    force_sip_table: t.Optional(
      t.String({
        example: 'registration',
        description:
          'Optional. When set, every decoded SIP message is written to this logical DuckLake table instead of auto-routing by method. Values: call, registration, default; aliases: reg, register, hep_proto_1_call, 1_call, etc. Same as multipart field force_table.\n',
      }),
    ),
    force_table: t.Optional(
      t.String({ description: 'Alias of force_sip_table (same semantics).' }),
    ),
  }),
} as const

export type ImportsModel = {
  [k in keyof typeof ImportsModel]: UnwrapSchema<(typeof ImportsModel)[k]>
}
