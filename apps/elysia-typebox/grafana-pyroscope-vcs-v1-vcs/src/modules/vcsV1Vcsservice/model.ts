import { t, type UnwrapSchema } from 'elysia'

export const VcsV1VcsserviceModel = {
  vcsV1VCSServiceGetCommitHeaders: t.Object({
    'connect-protocol-version': t
      .Transform(
        t.Union([
          t.Literal('1'),
          t.Literal(1, {
            title: 'Connect-Protocol-Version',
            description: 'Define the version of the Connect protocol',
          }),
        ]),
      )
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    'connect-timeout-ms': t.Optional(
      t.Number({ title: 'Connect-Timeout-Ms', description: 'Define the timeout, in ms' }),
    ),
  }),
  vcsV1VCSServiceGetCommitsHeaders: t.Object({
    'connect-protocol-version': t
      .Transform(
        t.Union([
          t.Literal('1'),
          t.Literal(1, {
            title: 'Connect-Protocol-Version',
            description: 'Define the version of the Connect protocol',
          }),
        ]),
      )
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    'connect-timeout-ms': t.Optional(
      t.Number({ title: 'Connect-Timeout-Ms', description: 'Define the timeout, in ms' }),
    ),
  }),
  vcsV1VCSServiceGetFileHeaders: t.Object({
    'connect-protocol-version': t
      .Transform(
        t.Union([
          t.Literal('1'),
          t.Literal(1, {
            title: 'Connect-Protocol-Version',
            description: 'Define the version of the Connect protocol',
          }),
        ]),
      )
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    'connect-timeout-ms': t.Optional(
      t.Number({ title: 'Connect-Timeout-Ms', description: 'Define the timeout, in ms' }),
    ),
  }),
  vcsV1VCSServiceGithubAppHeaders: t.Object({
    'connect-protocol-version': t
      .Transform(
        t.Union([
          t.Literal('1'),
          t.Literal(1, {
            title: 'Connect-Protocol-Version',
            description: 'Define the version of the Connect protocol',
          }),
        ]),
      )
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    'connect-timeout-ms': t.Optional(
      t.Number({ title: 'Connect-Timeout-Ms', description: 'Define the timeout, in ms' }),
    ),
  }),
  vcsV1VCSServiceGithubLoginHeaders: t.Object({
    'connect-protocol-version': t
      .Transform(
        t.Union([
          t.Literal('1'),
          t.Literal(1, {
            title: 'Connect-Protocol-Version',
            description: 'Define the version of the Connect protocol',
          }),
        ]),
      )
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    'connect-timeout-ms': t.Optional(
      t.Number({ title: 'Connect-Timeout-Ms', description: 'Define the timeout, in ms' }),
    ),
  }),
  vcsV1VCSServiceGithubRefreshHeaders: t.Object({
    'connect-protocol-version': t
      .Transform(
        t.Union([
          t.Literal('1'),
          t.Literal(1, {
            title: 'Connect-Protocol-Version',
            description: 'Define the version of the Connect protocol',
          }),
        ]),
      )
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    'connect-timeout-ms': t.Optional(
      t.Number({ title: 'Connect-Timeout-Ms', description: 'Define the timeout, in ms' }),
    ),
  }),
} as const

export type VcsV1VcsserviceModel = {
  [k in keyof typeof VcsV1VcsserviceModel]: UnwrapSchema<(typeof VcsV1VcsserviceModel)[k]>
}
