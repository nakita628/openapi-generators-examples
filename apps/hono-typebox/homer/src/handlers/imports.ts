import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const importsHandler = new Hono().post(
  '/imports/pcap',
  tbValidator(
    'form',
    Type.Object({
      file: Type.String(),
      override_to_current_time: Type.Optional(
        Type.Union(
          [
            Type.Literal('true'),
            Type.Literal('false'),
            Type.Literal('1'),
            Type.Literal('0'),
            Type.Literal('on'),
            Type.Literal('off'),
          ],
          {
            description:
              'When "true" / "1" / "on", packet timestamps are remapped so the first SIP frame is "now" and later frames keep the same deltas as in the capture.\n',
          },
        ),
      ),
      force_sip_table: Type.Optional(
        Type.String({
          description:
            'Optional. When set, every decoded SIP message is written to this logical DuckLake table instead of auto-routing by method. Values: call, registration, default; aliases: reg, register, hep_proto_1_call, 1_call, etc. Same as multipart field force_table.\n',
          examples: ['registration'],
        }),
      ),
      force_table: Type.Optional(
        Type.String({ description: 'Alias of force_sip_table (same semantics).' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
