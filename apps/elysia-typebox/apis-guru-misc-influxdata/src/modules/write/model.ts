import { t, type UnwrapSchema } from 'elysia'

export const WriteModel = {
  PostWriteQuery: t.Object({
    org: t.String({ description: 'All points within batch are written to this organization.' }),
    orgID: t.Optional(t.String()),
    bucket: t.String({ description: 'All points within batch are written to this bucket.' }),
    precision: t.Optional(t.UnionEnum(['ms', 's', 'us', 'ns'], { default: undefined })),
  }),
  PostWriteHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'content-encoding': t.Optional(
      t.UnionEnum(['gzip', 'identity'], {
        description:
          'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
        default: 'identity',
      }),
    ),
    'content-type': t.Optional(
      t.UnionEnum(['text/plain', 'text/plain; charset=utf-8', 'application/vnd.influx.arrow'], {
        description: 'Text/plain specifies the text line protocol; charset is assumed to be utf-8.',
        default: 'text/plain; charset=utf-8',
      }),
    ),
    'content-length': t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The length in decimal number of octets.',
      }),
    ),
    accept: t.Optional(
      t.Literal('application/json', {
        description: 'The return format for errors.',
        default: 'application/json',
      }),
    ),
  }),
} as const

export type WriteModel = { [k in keyof typeof WriteModel]: UnwrapSchema<(typeof WriteModel)[k]> }
