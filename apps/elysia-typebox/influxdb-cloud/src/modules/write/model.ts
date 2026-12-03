import { t, type UnwrapSchema } from 'elysia'

export const WriteModel = {
  PostWriteQuery: t.Object({
    org: t.String({ description: 'The organization name or ID.' }),
    orgID: t.Optional(t.String()),
    bucket: t.String({ description: 'The bucket name or ID.' }),
    precision: t.Optional(t.UnionEnum(['ms', 's', 'us', 'ns'], { default: undefined })),
  }),
  PostWriteHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'content-encoding': t.Optional(
      t.UnionEnum(['gzip', 'identity'], {
        description:
          'Content coding.\nUse `gzip` for compressed data or `identity` for unmodified, uncompressed data.\n',
        default: 'identity',
      }),
    ),
    'content-type': t.Optional(
      t.UnionEnum(['text/plain', 'text/plain; charset=utf-8'], {
        description:
          '`text/plain` is the content type for line protocol. `UTF-8` is the default character set.\n',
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
        description: 'Error content type.',
        default: 'application/json',
      }),
    ),
  }),
  PostWriteResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
} as const

export type WriteModel = { [k in keyof typeof WriteModel]: UnwrapSchema<(typeof WriteModel)[k]> }
